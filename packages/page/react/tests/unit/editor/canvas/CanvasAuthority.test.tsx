import { renderToString } from 'react-dom/server';
import { StrictMode, useLayoutEffect } from 'react';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
    ContentEditor, useContentEditor, useContentSelector, useGetContentEditor,
    type CanvasConfig, type CanvasData, type ContentControls,
} from '../../../../src/editor/canvas/ContentEditor';

afterEach(cleanup);
const item = (id: string) => ({type:'Note', props:{id, text:id}, readOnly: {text: id === 'locked'}});
const data: CanvasData = {root: {props:{title:'Draft'}}, content:[item('locked'),item('open')]};
const config: CanvasConfig = {components:{Note:{render:({id})=><span>{id}</span>}}};
type Editor = ContentControls<CanvasData>;
function setup() {
    let current: Editor;
    let read: () => Editor;
    function Inspector() {
        const getter = useGetContentEditor();
        const title = useContentSelector(state => String(state.data.root.props?.title));
        const editor = useContentEditor();
        useLayoutEffect(() => {
            expect(getter()).toBe(editor);
            expect(title).toBe(editor.data.root.props?.title);
            current = editor;
            read = getter;
        });
        return <output>{title}</output>;
    }
    const props = {onChange:vi.fn(), onSelect:vi.fn(), config, data, selectedId:'open', controls:<Inspector/>};
    const view = render(<ContentEditor {...props}/>, {wrapper: StrictMode});
    return { ...view, props, editor: () => current, getter: () => read };
}

it('keeps selector and delayed reads in the correct editor across Strict Mode commits', () => {
    const first = setup(), second = setup();
    const read = first.getter();
    first.rerender(<ContentEditor {...first.props} data={{...data, root:{props:{title:'New'}}}}/>);
    expect(read).toBe(first.getter());
    expect(read().data.root.props?.title).toBe('New');
    expect(second.getter()().data.root.props?.title).toBe('Draft');
    expect(screen.getByText('New')).toBeVisible();
    first.unmount();
    expect(read).toThrow('unmounted');
});

it('supplies the initial document to a mounted extension before the first commit', () => {
    function Title() {
        const read = useGetContentEditor();
        return <span>{String(read().data.root.props?.title)}</span>;
    }
    render(<ContentEditor config={config} data={data} selectedId={null}
        onChange={vi.fn()} onSelect={vi.fn()} controls={<Title/>} />);
    expect(screen.getByText('Draft')).toBeVisible();
});

it('requires the native provider for a delayed reader', () => {
    function Outside() { useGetContentEditor(); return null; }
    expect(() => renderToString(<Outside/>)).toThrow('requires ContentEditor');
});

it('discards all old commands after rejection, policy changes, host changes and unmount', async () => {
    const view = setup();
    const { props, editor } = view;
    async function stale(old: Editor) {
        old.select('locked');
        old.move('open','content',0);
        old.change(data);
        await old.resolveDataById('open');
        await old.refreshPermissions('open');
        expect(old.isCurrent()).toBe(false);
    }
    for (const next of [{rejectionRevision:1},{config:{components:{Note:{...config.components.Note!,permissions:{drag:false}}}}},{onChange:vi.fn()}]) {
        const old = editor();
        view.rerender(<ContentEditor {...props} {...next}/>);
        await stale(old);
    }
    view.unmount();
    await stale(editor());
    expect(props.onChange).not.toHaveBeenCalled();
    expect(props.onSelect).not.toHaveBeenCalled();
});

it('separates immutable authority from public data, raw edits, and host-owned reorders', () => {
    const {editor,props,rerender} = setup();
    const current = editor();
    current.data.content[0]!.props.text = 'mutated';
    expect(data.content[0]!.props.text).toBe('locked');
    current.change(current.data);
    current.change({...data,content:[...data.content].reverse()});
    current.change({...data,content:[item('foreign')]});
    current.change({...data,root:{...data.root,readOnly:{title:true}}});
    current.change({...data,root:{props:{title:'New',parentId:'other'}}});
    current.change({...data,root:{props:{title:'New',id:'another'}}});
    expect(() => current.change({...data,root:{props:{title:NaN}}})).toThrow();
    expect(props.onChange).not.toHaveBeenCalled();
    const onMove = vi.fn();
    rerender(<ContentEditor {...props} moves={false} onMove={onMove}/>);
    editor().move('open','unknown',0);
    expect(onMove).not.toHaveBeenCalled();
    act(() => {
        editor().move('open','content',0);
        editor().move('open','content',0);
        editor().change(data);
    });
    expect(onMove).toHaveBeenCalledExactlyOnceWith({...data,content:[...data.content].reverse()});
    expect(editor().canMove('open',null,'unknown')).toBe(false);
    const next = structuredClone(data);
    next.content[1]!.props.text = 'edited';
    act(() => { editor().change(next); editor().change(next); });
    next.content[1]!.props.text = 'late';
    expect(props.onChange).toHaveBeenCalledTimes(1);
    expect(editor().data.content[1]!.props.text).toBe('edited');
});

it('applies the resolved inspector fields and invalidates writes immediately on refresh or selection', async () => {
    const {props,rerender,editor} = setup();
    let allowed = true;
    function Fields() {
        const { getFields } = useContentEditor();
        return <label>{getFields('open').text?.label}<input/></label>;
    }
    const fields = vi.fn(() => ({text:{type:'text' as const,label:'Caption'}}));
    const dynamic: CanvasConfig = {components:{Note:{
        ...config.components.Note!,resolvePermissions:async () => ({edit:allowed}),resolveFields:fields,
    }}};
    rerender(<ContentEditor {...props} config={dynamic} controls={null}/>);
    await waitFor(() => expect(screen.getByLabelText('Move selected component')).toBeEnabled());
    expect(fields).not.toHaveBeenCalled();
    rerender(<ContentEditor {...props} config={dynamic} controls={<>{props.controls}<Fields/></>}/>);
    expect(await screen.findByLabelText('Caption')).toBeVisible();
    await act(async () => { await editor().resolveDataById('open'); });
    act(() => {editor().select('locked'); editor().change(data);});
    await waitFor(() => expect(editor().isCurrent()).toBe(true));
    allowed = false;
    await act(async () => {
        const pending = editor().refreshPermissions('open');
        editor().change(data);
        await pending;
    });
    editor().change({...data,content:[item('locked'),{...item('open'),props:{id:'open',text:'blocked'}}]});
    expect(editor().getPermissions('open').edit).toBe(false);
    expect(props.onChange).not.toHaveBeenCalled();
});

it('renders the native host surface inside the provider and exposes failed decisions', async () => {
    const {props, rerender, editor} = setup();
    const root = {fields:{body:{type:'slot' as const}}};
    const doc = {...data,root:{props:{title:'Draft',body:[]}}};
    rerender(<ContentEditor {...props} data={doc} config={{...config,root}} renderSurface={surface=><main>{surface}</main>}/>);
    expect(screen.getByRole('main')).toBeVisible();
    expect(editor().canMove('open',null,'body')).toBe(true);
    const denied: CanvasConfig = {components:{Note:{...config.components.Note!,resolvePermissions:async () => {throw new Error('private detail');}}}};
    rerender(<ContentEditor {...props} config={denied}/>);
    expect(await screen.findByRole('alert')).toHaveTextContent('Editing is unavailable');
    expect(screen.queryByText('private detail')).toBeNull();
    expect(editor().isCurrent()).toBe(false);
});

it('drops a pending edit when the accepting host changes with the same input references', () => {
    const {props, editor, rerender} = setup();
    const pending = {...data, root:{props:{title:'Unaccepted draft'}}};
    act(() => editor().change(pending));
    expect(editor().data).toEqual(pending);
    const replacement = vi.fn();
    rerender(<ContentEditor {...props} onChange={replacement}/>);
    expect(editor().data).toEqual(data);
    expect(replacement).not.toHaveBeenCalled();
});

it('protects raw edits and moves inside a locked legacy zone but keeps unlocked edits', () => {
    const {props,editor,rerender} = setup();
    const doc = {...data,content:[{...item('open'),readOnly:{notes:true}}],zones:{'open:notes':[item('first'),item('second')]}};
    rerender(<ContentEditor {...props} data={doc}/>);
    const edited = structuredClone(doc);
    edited.zones['open:notes'][0]!.props.text = 'edited';
    act(() => editor().change(edited));
    act(() => editor().move('first','content',0));
    expect(props.onChange).not.toHaveBeenCalled();
    const unlocked = {...doc,content:[item('open')]};
    rerender(<ContentEditor {...props} data={unlocked}/>);
    act(() => editor().move('first','zone:open:notes',2));
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith({...unlocked,zones:{'open:notes':[item('second'),item('first')]}});
});
