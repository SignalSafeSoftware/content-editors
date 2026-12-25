import { useMemo } from 'react';
import { act, cleanup, render, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ContentEditor, type CanvasConfig, type CanvasData } from '../../../../src/editor/canvas/ContentEditor';
import { canvasTree } from '../../../../src/editor/canvas/canvasTree';
import { type CanvasResolvers, useCanvasResolvers } from '../../../../src/editor/canvas/canvasResolvers';

type Extension = CanvasResolvers<Record<string, unknown>>;
const note = (value = 'first', id = 'x') => ({ type: 'Note', props: { id, value } });
const documentWith = (...content: CanvasData['content']): CanvasData => ({ root: { props: { title: 'initial' } }, content });
const initial = documentWith(note());
const renderNothing = () => null;
function config(callbacks: Extension, root?: CanvasConfig['root']): CanvasConfig {
    return {
        components: {
            Note: { render: renderNothing, fields: { value: { type: 'text' } }, ...callbacks },
            Group: { render: renderNothing, fields: { children: { type: 'slot' } } }
        }, ...root && { root }
    };
}
function mount(settings: CanvasConfig, data = initial, selectedId: string | null = 'x') {
    const onResolve = vi.fn<(next: CanvasData) => void>();
    const props = { data, config: settings, selectedId, rejectionRevision: 0, onResolve };
    const hook = renderHook((inputs: typeof props) => {
        const tree = useMemo(() => canvasTree(inputs.data, inputs.config), [inputs.config, inputs.data]);
        return useCanvasResolvers({ ...inputs, tree });
    }, { initialProps: props });
    return { ...hook, props, onResolve };
}
async function tick() { await act(async () => { await Promise.resolve(); }); }
afterEach(cleanup);
it('passes detached data, metadata, selection and previous fields to trusted callbacks', async () => {
    const fields: string[] = [];
    const decisions: unknown[] = [];
    const panel = config({
        metadata: { name: 'demo' },
        resolvePermissions(item, params) {
            decisions.push([item.props.value, params.permissions, params.lastPermissions, params.appState.ui.itemSelector, params.parent?.type]);
            params.permissions.insert = true;
            params.appState.data.content.length = 0;
            item.props.value = 'local';
            return { insert: true, drag: false };
        },
        async resolveFields(item, params) {
            fields.push(String(params.metadata.name) + ' ' + String(params.lastData?.props.value) + ' ' + String(params.lastFields.value?.type));
            expect(params.fields.value?.type).toBe('text');
            expect(params.changed.value).toBe(true);
            return { value: { type: item.props.value === 'first' ? 'textarea' : 'number' } };
        }
    });
    const { props, result, rerender, onResolve } = mount(panel);
    expect(result.current.getPermissions('x').edit).toBe(false);
    expect(result.current.getFields('x')).toEqual({});
    await tick();
    expect(result.current.getPermissions('x')).toEqual({ drag: false, edit: true, delete: false, duplicate: false, insert: false });
    expect(result.current.getFields('x')).toEqual({ value: { type: 'textarea' } });
    expect(initial).toEqual(documentWith(note()));
    rerender({ ...props, data: documentWith(note('updated')) });
    await tick();
    expect(fields).toEqual(['demo undefined text', 'demo first textarea']);
    expect(decisions[1]).toEqual(['updated', expect.objectContaining({ drag: true }), expect.objectContaining({ drag: false }), { zone: 'root:default-zone', index: 0 }, 'root']);
    expect(result.current.getFields('x')).toEqual({ value: { type: 'number' } });
    expect(onResolve).not.toHaveBeenCalled();
});

it('proposes one transaction for nested edits and root data, ignores echo and rollback', async () => {
    const nested = documentWith({ type: 'Group', props: { id: 'parent', children: [note()] } });
    const event = vi.fn();
    const panel = config({
        async resolveData(item, { trigger, parent, root }) {
            event(trigger, parent?.props.id, root.props?.title);
            return { props: { id: item.props.id, value: 'result' }, readOnly: { value: true } };
        }
    }, { resolveData: () => ({ props: { title: 'second' } }) });
    const { onResolve, props, rerender } = mount(panel, nested);
    await tick();
    expect(event).toHaveBeenCalledExactlyOnceWith('load', 'parent', 'initial');
    expect(onResolve).toHaveBeenCalledExactlyOnceWith({ root: { props: { title: 'second' } }, content: [{ type: 'Group', props: { id: 'parent', children: [{ ...note('result'), readOnly: { value: true } }] } }] });
    rerender({ ...props, data: structuredClone(onResolve.mock.calls[0]![0]) });
    await tick();
    rerender({ ...props, rejectionRevision: 1 });
    await tick();
    expect(event).toHaveBeenCalledTimes(1);
    expect(onResolve).toHaveBeenCalledTimes(1);
});

it('resolves only changed nodes and provides explicit refresh operations', async () => {
    const triggers: string[] = [];
    const panel = config({ resolveData(item, { trigger }) { triggers.push(item.props.id + ':' + trigger); return {}; } });
    const { props, rerender, result, onResolve } = mount(panel);
    await tick();
    rerender({ ...props, data: documentWith(note('new'), note('a', 'other')) });
    await tick();
    rerender({ ...props, data: documentWith(note('a', 'other'), note('new')) });
    await tick();
    await act(() => result.current.resolveDataById('x'));
    await act(() => result.current.refreshPermissions('x'));
    expect(triggers).toEqual(['x:load', 'x:replace', 'other:insert', 'other:move', 'x:move', 'x:force']);
    expect(onResolve).not.toHaveBeenCalled();
    await expect(result.current.refreshPermissions('missing')).rejects.toThrow();
});

it('does not restore edit rights or drag when an ancestor has locked the surface', async () => {
    const propose = vi.fn(() => ({}));
    const panel = config({ resolveData: propose, resolvePermissions: () => ({ drag: true, edit: true }) }, { permissions: { drag: false, edit: false } });
    const { result } = mount(panel);
    await tick();
    expect(result.current.getPermissions('x')).toMatchObject({ drag: false, edit: false });
    expect(result.current.getPermissions('missing').edit).toBe(false);
    expect(propose).not.toHaveBeenCalled();
});

it('invalidates pending or stale permission responses when the document is replaced', async () => {
    let finish!: (permissions: { drag: boolean }) => void;
    const delayed = new Promise<{ drag: boolean }>(resolve => { finish = resolve; });
    const panel = config({ resolvePermissions: item => item.props.value === 'first' ? delayed : { drag: false } });
    const { result, rerender, props } = mount(panel);
    await tick();
    expect(result.current.getPermissions('x').drag).toBe(false);
    rerender({ ...props, data: documentWith(note('current')) });
    await tick();
    expect(result.current.getPermissions('x').edit).toBe(true);
    finish({ drag: true });
    await tick();
    expect(result.current.getPermissions('x').drag).toBe(false);
});

it('rejects stale forced proposals and failed refreshes, allowing an explicit retry', async () => {
    let finish!: (data: { props: { value: string } }) => void;
    let fail = false;
    const panel = config({
        resolveData: (_, p) => p.trigger === 'force' ? new Promise(resolve => { finish = resolve; }) : {},
        resolvePermissions() { if (fail) throw new Error('unavailable'); return {}; }
    });
    const { props, result, rerender, onResolve } = mount(panel);
    await tick();
    let request!: Promise<void>;
    await act(async () => { request = result.current.resolveDataById('x'); });
    rerender({ ...props, data: documentWith(note('updated')) });
    await tick();
    await act(async () => { finish({ props: { value: 'outdated' } }); await request; });
    expect(onResolve).not.toHaveBeenCalled();
    fail = true;
    await act(async () => { await expect(result.current.refreshPermissions('x')).rejects.toThrow('unavailable'); });
    expect(result.current.resolutionError).toBeTruthy();
    expect(result.current.getPermissions('x').edit).toBe(false);
    fail = false;
    await act(() => result.current.refreshPermissions('x'));
    expect(result.current.resolutionError).toBeNull();
    expect(result.current.getPermissions('x').edit).toBe(true);
});

it.each([
    { resolveData: () => ({ props: { id: 'another' } }) },
    { resolveData: () => ({ props: { other: [{ key: NaN }] } }) },
    { resolveData: () => ({ props: { other: undefined } }) },
    { resolveData: () => ({ props: { parentId: 'x' } }) },
    { resolveData: () => ({ props: { value: 'overwrite' } }) },
    { resolveData: () => ({ readOnly: { value: false } }) },
    { resolveFields: () => ({ value: { type: 'slot' as const } }) },
    { resolveData: () => Promise.reject(new Error('private details')) },
])('fails closed on invalid callbacks without partial writes %#', async callback => {
    const data = documentWith({ ...note(), readOnly: { value: true } });
    const { result, onResolve } = mount(config(callback, { resolveData: () => ({ props: { title: 'changed' } }) }), data);
    await tick();
    expect(result.current.resolutionError).toContain('unavailable');
    expect(result.current.resolutionError).not.toContain('private details');
    expect(result.current.getPermissions('x').edit).toBe(false);
    expect(onResolve).not.toHaveBeenCalled();
});

const group = (readOnly = false) => ({
    type: 'Group', props: { id: 'p', children: [note()] }, readOnly: { children: readOnly }
});

it('honors static ancestry and refuses ambiguous identities without asynchronous setup', () => {
    const panel = config({});
    panel.components.Group!.permissions = { edit: false, drag: false };
    const { result, rerender, props } = mount(panel, documentWith(group()));
    expect(result.current.isActive()).toBe(true);
    expect(result.current.getPermissions('x')).toMatchObject({ edit: false, drag: false });
    expect(result.current.getFields('root')).toEqual({});
    rerender({ ...props, data: documentWith(note()) });
    result.current.getFields('x').value!.type = 'number';
    expect(panel.components.Note!.fields?.value?.type).toBe('text');
    for (const data of [documentWith(note(), note()), documentWith(note('', 'root'))]) {
        rerender({ ...props, data });
        expect(result.current.getPermissions('root').edit).toBe(false);
    }
    rerender({
        ...props, config: { ...panel, components: { Note: panel.components.Note!, Unknown: { ...panel.components.Group! } } },
        data: documentWith(group())
    });
    expect(result.current.getPermissions('x').edit).toBe(false);
});

it('denies forced resolution under a read-only slot and preserves dynamic root fields', async () => {
    const resolveData = vi.fn(() => ({ props: { value: 'overwrite' } }));
    const panel = config({ resolveData }, {
        fields: { title: { type: 'text' } },
        resolveFields: () => ({ options: { type: 'select', options: [{ value: 1, label: 'one' }] } })
    });
    const { result, onResolve } = mount(panel, documentWith(group(true)), null);
    await tick();
    expect(result.current.getPermissions('x').edit).toBe(false);
    const detached = result.current.getFields('root');
    detached.options!.type = 'text';
    expect(result.current.getFields('root').options?.type).toBe('select');
    await act(() => result.current.resolveDataById('x'));
    expect(resolveData).not.toHaveBeenCalled();
    expect(onResolve).not.toHaveBeenCalled();
});

it('accepts JSON values and prevents rewriting nested slots via fields', async () => {
    const other = { values: [true, false, null, 3] };
    const { onResolve } = mount(config({ resolveData: () => ({ props: { other } }) }));
    await tick();
    other.values.length = 0;
    expect(onResolve.mock.calls[0]?.[0].content[0]?.props.other).toEqual({ values: [true, false, null, 3] });
    const panel = config({ resolveFields: () => ({}) });
    panel.components.Note!.fields = { group: { type: 'object', objectFields: { rows: { type: 'array', arrayFields: { items: { type: 'slot' } } } } } };
    const { result } = mount(panel);
    await tick();
    expect(result.current.resolutionError).toBeTruthy();
});

it('revokes pending work and retained controls on refresh, data change and unmount', async () => {
    const { result, props, rerender, unmount } = mount(config({ resolveData: () => ({}) }));
    await tick();
    const first = result.current;
    expect(first.isActive()).toBe(true);
    await act(async () => {
        const pending = first.refreshPermissions('x');
        expect(first.isActive()).toBe(false);
        await pending;
    });
    await expect(first.resolveDataById('x')).rejects.toThrow();
    const second = result.current;
    rerender({ ...props, data: documentWith(note('latest')) });
    const previousHost = second.refreshPermissions('x');
    unmount();
    await expect(previousHost).rejects.toThrow();
    await tick();
    expect(second.isActive()).toBe(false);
});

it('ignores late field results and failed callbacks after unmount', async () => {
    let resolve!: (value: Record<string, never>) => void;
    let reject!: (error: Error) => void;
    const stale = mount(config({ resolveFields: () => new Promise(done => { resolve = done; }) }));
    const failed = mount(config({ resolveData: () => new Promise((_, fail) => { reject = fail; }) }));
    await tick();
    stale.unmount();
    failed.unmount();
    resolve({});
    reject(new Error('stale'));
    await tick();
    expect(failed.onResolve).not.toHaveBeenCalled();
});

it('applies at most one proposal to the current host, never to a replacement host', async () => {
    let finish!: (patch: { props: { value: string } }) => void;
    const resolveData = vi.fn<NonNullable<Extension['resolveData']>>()
        .mockImplementationOnce(() => new Promise(done => { finish = done; }))
        .mockReturnValue({ props: { value: 'approved' } });
    const props = { data: initial, config: config({ resolveData }), selectedId: 'x', onSelect: vi.fn(), onChange: vi.fn() };
    const { rerender } = render(<ContentEditor {...props} />);
    await tick();
    const onChange = vi.fn();
    rerender(<ContentEditor {...props} onChange={onChange} />);
    await waitFor(() => expect(onChange).toHaveBeenCalledExactlyOnceWith(documentWith(note('approved'))));
    finish({ props: { value: 'stale' } });
    await tick();
    rerender(<ContentEditor {...props} onChange={onChange} rejectionRevision={1} />);
    await tick();
    expect(props.onChange).not.toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(resolveData).toHaveBeenCalledTimes(2);
});

it('rejects a simultaneous descendant patch and parent slot lock as one transaction', async () => {
    const panel = config({ resolveData: () => ({ props: { value: 'outside' } }) });
    panel.components.Group!.resolveData = () => ({ readOnly: { children: true } });
    const { result, onResolve } = mount(panel, documentWith(group()));
    await tick();
    expect(result.current.resolutionError).toBeTruthy();
    expect(onResolve).not.toHaveBeenCalled();
});

it('denies descendants of definitions inherited through the prototype', () => {
    const panel = config({});
    const components = { Note: panel.components.Note! };
    Object.setPrototypeOf(components, { Group: panel.components.Group });
    const { result } = mount({ components }, documentWith(group()));
    expect(result.current.getPermissions('x').edit).toBe(false);
});

it('supports a host that unmounts immediately after accepting a resolution', async () => {
    const { onResolve, result, unmount } = mount(config({ resolveData: () => ({ props: { value: 'close' } }) }));
    onResolve.mockImplementation(unmount);
    await tick();
    expect(onResolve).toHaveBeenCalledTimes(1);
    expect(result.current.isActive()).toBe(false);
});

it('leaves field callbacks dormant until a field inspector is mounted', async () => {
    const resolveFields = vi.fn(() => ({}));
    const props = { data: initial, config: config({ resolveFields }), selectedId: 'x', onSelect: vi.fn(), onChange: vi.fn() };
    const { rerender } = render(<ContentEditor {...props} />);
    await tick();
    expect(resolveFields).not.toHaveBeenCalled();
    rerender(<ContentEditor {...props} controls={<div />} />);
    await tick();
    expect(resolveFields).toHaveBeenCalledTimes(1);
});

it('separates prior values, fields and permission decisions across configuration changes', async () => {
    const first = config({
        resolveFields: () => ({ value: {type:'text', label:'Original field'} }),
        resolvePermissions: () => ({drag:false}),
    });
    const {props,rerender,onResolve} = mount(first);
    await tick();
    const permissions = vi.fn(() => ({}));
    const fields = vi.fn(() => ({}));
    const replacement = config({resolvePermissions:permissions,resolveFields:fields});
    rerender({...props,config:replacement,data:documentWith(note('replacement'))});
    await tick();
    expect(permissions).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({lastData:null,lastPermissions:null}));
    expect(fields).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({lastData:null,lastFields:{value:{type:'text'}}}));
    expect(onResolve).not.toHaveBeenCalled();
});

it('does not replay a load on accepted data when the host creates inline configuration', async () => {
    const resolveData = vi.fn(() => ({props:{value:'accepted'}}));
    const {props,rerender,onResolve} = mount(config({resolveData}));
    await tick();
    const data = onResolve.mock.calls[0]![0];
    rerender({...props,data,config:config({resolveData})});
    await tick();
    expect(resolveData).toHaveBeenCalledTimes(1);
});

it('resolves nested legacy zones from their real owner even when stored child first', async () => {
    const resolveData = vi.fn(() => ({}));
    const panel = config({resolveData});
    panel.components.Group!.resolvePermissions = item => ({edit:item.props.id !== 'p'});
    const data = {...documentWith(group()), zones:{
        'inner:body':[note('nested','child')],
        'p:extra':[{type:'Group',props:{id:'inner',children:[]}}],
    }};
    const {result} = mount(panel,data,'child');
    await tick();
    expect(result.current.getPermissions('child').edit).toBe(false);
    expect(resolveData).not.toHaveBeenCalled();
});

it('keeps orphan, ambiguous and cyclic zones inert without blocking valid owners with punctuation', async () => {
    const resolveData = vi.fn(() => ({}));
    const panel = config({resolveData});
    const doc = documentWith(note('first','one'), note('second','one:two'),note('other','a:b'));
    doc.zones = {
        'one:two:third':[note('a','ambiguous')], 'gone:extra':[note('b','orphan')],
        'self:extra':[note('c','self')], 'a:b:extra':[note('d','allowed')], 'root:extra':[note('e','under-root')],
    };
    const {result} = mount(panel,doc,'one');
    await tick();
    for (const id of ['ambiguous','orphan','self']) {
        expect(result.current.getPermissions(id)).toMatchObject({drag:false,edit:false});
    }
    expect(result.current.getPermissions('allowed').edit).toBe(true);
    expect(result.current.getPermissions('under-root').edit).toBe(true);
    expect(resolveData).toHaveBeenCalledTimes(5);
});
