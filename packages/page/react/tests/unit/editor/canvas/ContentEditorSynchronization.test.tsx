import type { CanvasConfig as Config, CanvasData as Data, CanvasSlot as Slot } from '../../../../src/editor/canvas/ContentEditor';
import { act, cleanup, render, screen } from '@testing-library/react';
import { useLayoutEffect, useState } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { ContentEditor, useContentEditor } from "../../../../src/editor/canvas/ContentEditor";

import { contentEditorUpdate } from '../../../../src/editor/canvas/contentEditorUpdate';

type Blocks = { Text: { text: string }; Group: { label: string; items: Slot } };
type Root = { title?: string; items: Slot };

let edit: ((extra?: Record<string, string>) => void) | undefined;
function Text({ text }: Readonly<{ text: string }>) {
    const { change, data } = useContentEditor<Data<Blocks, Root>>();
    useLayoutEffect(() => {
        edit = extra => change({ ...data, root: { props: { ...data.root.props, items: [
            { type: 'Group', props: { id: 'group', label: 'Group', items: [
                { type: 'Text', props: { id: 'text', text: 'Native edit', ...extra } },
            ] } },
        ] } } });
        return () => { edit = undefined; };
    }, [change, data]);
    return <span>{text}</span>;
}
let observed: Data<Blocks, Root>;
function RootView({title, items: Items}: Readonly<{ title?: string; items: () => React.ReactNode }>) {
    const { data } = useContentEditor<Data<Blocks, Root>>();
    useLayoutEffect(() => { observed = data; }, [data]);
    return <main><h1>{title}</h1><Items /></main>;
}
function action(before: Data<Blocks, Root>, after: Data<Blocks, Root>) {
    return contentEditorUpdate(before, after, config, () => ({index: 0, zone: 'group:items'}));
}
const config: Config<Blocks, Root> = {
    root: { fields: { title: { type: 'text' }, items: { type: 'slot' } }, render: RootView },
    components: {
        Group: { fields: { label: { type: 'text' }, items: { type: 'slot' } }, render: ({ label, items: Items }) => <section aria-label={label}><Items /></section> },
        Text: { fields: { text: { type: 'text' } }, render: Text },
    },
};
function document(text = 'Initial', title: string | null = 'Page'): Data<Blocks, Root> {
    return { root: { props: { ...(title === null ? {} : { title }), items: [{ type: 'Group', props: { id: 'group', label: 'Group', items: [{ type: 'Text', props: { id: 'text', text } }] } }] } }, content: [] };
}
afterEach(cleanup);

it('rejects ambiguous keys in native edits before preview or host notification and allows the next edit', async () => {
    const change = vi.fn();
    render(<ContentEditor config={config} data={document()} selectedId="text" onSelect={vi.fn()} onChange={change} />);
    await screen.findByText('Initial');
    change.mockClear();
    expect(() => edit?.({ 'label.part': 'Unexpected' })).toThrow('expected a literal, nonnumeric object key');
    expect(screen.getByText('Initial')).toBeVisible();
    expect(change).not.toHaveBeenCalled();
    await act(async () => { edit?.(); });
    expect(screen.getByText('Native edit')).toBeVisible();
    expect(change).toHaveBeenCalledTimes(1);
});

it('does not feed an accepted native edit back into the engine', async () => {
    const onChange = vi.fn();
    function Controlled() {
        const [data, change] = useState(document());
        return <ContentEditor config={config} data={data} selectedId="text" onSelect={vi.fn()} onChange={next => { onChange(next); change(next); }} />;
    }
    await act(async () => { render(<Controlled />); });
    await act(async () => { if (!edit) throw new Error('Missing engine edit'); edit(); });
    expect(screen.getByText('Native edit')).toBeVisible();
    expect(onChange).toHaveBeenCalledExactlyOnceWith(document('Native edit'));
});

it('uses atomic actions for a nested text edit and a root edit without adding engine history', async () => {
    const change = vi.fn();
    const view = render(<ContentEditor config={config} data={document()} selectedId="text" onSelect={vi.fn()} onChange={change} />);
    await screen.findByText('Initial');

    await act(async () => { view.rerender(<ContentEditor config={config} data={document('Edited')} selectedId="text" onSelect={vi.fn()} onChange={change} />); });
    expect(screen.getByText('Edited')).toBeVisible();
    expect([action(document(), observed)]).toMatchObject([{ type: 'replace', recordHistory: false, destinationIndex: 0, destinationZone: 'group:items' }]);
    await act(async () => { view.rerender(<ContentEditor config={config} data={document('Edited', 'Renamed')} selectedId="text" onSelect={vi.fn()} onChange={change} />); });
    expect(screen.getByRole('heading')).toHaveTextContent('Renamed');
    expect([action(document('Edited'), observed)]).toMatchObject([{ type: 'replaceRoot', recordHistory: false }]);
    expect(change).not.toHaveBeenCalled();
});

it('fully replaces removed root props and multiple-node edits once, preserving metadata', async () => {
    const snapshots: Data<Blocks, Root>[] = [];
    const change = (data: Data<Blocks, Root>) => snapshots.push(data);
    const view = render(<ContentEditor config={config} data={document()} selectedId="text" onSelect={vi.fn()} onChange={change} />);
    await screen.findByText('Initial');
    snapshots.length = 0;
    const next = document('Restored', null);
    next.root.readOnly = { title: true };
    await act(async () => { view.rerender(<ContentEditor config={config} data={next} selectedId="text" onSelect={vi.fn()} onChange={change} />); });
    expect(screen.getByRole('heading')).toBeEmptyDOMElement();
    expect(screen.getByText('Restored')).toBeVisible();
    const replacements = [action(document(), observed)];
    expect(replacements).toHaveLength(1);
    expect(replacements[0]).toMatchObject({ type: 'setData', recordHistory: false });
    expect(replacements[0]?.type === 'setData' && typeof replacements[0].data).toBe('function');
    expect(snapshots).toHaveLength(0);
    expect(observed.root.readOnly).toEqual({ title: true });
    expect(observed.root.props).not.toHaveProperty('title');
});

it('restores structural history as one transaction and preserves selection and root/node readOnly', async () => {
    const change = vi.fn(), select = vi.fn();
    const view = render(<ContentEditor config={config} data={document()} selectedId="text" onSelect={select} onChange={change} />);
    await screen.findByText('Initial');
    const withoutText: Data<Blocks, Root> = { root: { props: { title: 'Page', items: [] } }, content: [] };
    change.mockClear();
    await act(async () => { view.rerender(<ContentEditor config={config} data={withoutText} selectedId="" onSelect={select} onChange={change} />); });
    expect(screen.queryByText('Initial')).toBeNull();
    expect([action(document(), observed)]).toMatchObject([{ type: 'setData', recordHistory: false }]);
    expect(change).not.toHaveBeenCalled();
    const restored = document('Undo restored');
    restored.root.readOnly = { title: true };
    change.mockClear();
    await act(async () => { view.rerender(<ContentEditor config={config} data={restored} selectedId="text" onSelect={select} onChange={change} />); });
    expect(screen.getByText('Undo restored')).toBeVisible();
    expect([action(withoutText, observed)]).toMatchObject([{ type: 'setData', recordHistory: false }]);
    expect(change).not.toHaveBeenCalled();
    expect(select).not.toHaveBeenCalled();
    expect(observed.root.readOnly).toEqual({ title: true });
    const metadataOnly = document('Undo restored');
    metadataOnly.root.readOnly = { title: false };
    change.mockClear();
    await act(async () => { view.rerender(<ContentEditor config={config} data={metadataOnly} selectedId="text" onSelect={select} onChange={change} />); });
    expect([action(restored, observed)]).toMatchObject([{ type: 'replaceRoot', recordHistory: false }]);
    expect(observed.root.readOnly).toEqual({ title: false });
});
