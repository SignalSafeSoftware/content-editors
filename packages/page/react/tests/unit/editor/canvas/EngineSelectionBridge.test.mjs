import React from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ContentEditor, useContentEditor } from "../../../../src/editor/canvas/ContentEditor";

afterEach(()=>{cleanup();vi.restoreAllMocks();globalThis.document.body.replaceChildren();});
const item = id => ({ type: 'Entry', props: { id } });
const config = { components: { Entry: { render: ({id}) => React.createElement('span', null, id) } } };
const data = { root:{}, content: [item('first'), item('second')] };
const viewProps = selectedId => ({config,data,selectedId,onSelect:vi.fn(),onChange:vi.fn()});
const element = props => React.createElement(ContentEditor, props);
const selection = () => screen.getByLabelText('Canvas selection');

it('reports native engine selection but preserves a host selection outside the content canvas',()=>{
    const props = viewProps(null);
    render(element(props));
    fireEvent.pointerDown(screen.getByText('second', {selector:'span'}));
    expect(props.onSelect).toHaveBeenLastCalledWith('second');
    expect(selection()).toHaveValue('second');
    props.onSelect.mockClear();
    fireEvent.pointerDown(globalThis.document.querySelector('[data-canvas-slot]'));
    expect(selection()).toHaveValue('');
    expect(props.onSelect).not.toHaveBeenCalled();
});
it('waits for an inserted host selection to enter the engine projection',()=>{
    const props=viewProps('pending');
    const view=render(element(props));
    expect(selection()).toHaveValue('');
    view.rerender(element({...props,data:{...data,content:[item('pending')]}}));
    expect(selection()).toHaveValue('pending');
    expect(props.onSelect).not.toHaveBeenCalled();
});
it('reports native selection when a formerly focused inline target no longer exists',()=>{
    const field=globalThis.document.createElement('input');field.className='content-inline-editor';globalThis.document.body.append(field);field.focus();
    const props=viewProps('removed');
    render(element(props));
    fireEvent.pointerDown(screen.getByText('second', {selector:'span'}));
    expect(props.onSelect).toHaveBeenCalledWith('second');
});
it('clears a projected native selector when the host retains an external selection', () => {
    const props = viewProps('first');
    const view = render(element(props));
    expect(selection()).toHaveValue('first');
    view.rerender(element({...props, selectedId:null}));
    expect(selection()).toHaveValue('');
    expect(props.onSelect).not.toHaveBeenCalled();
});
it('ignores stale native edits after authoritatively loading another document', () => {
    let controls;
    function Renderer() {
        controls = useContentEditor();
        return null;
    }
    const props={...viewProps('first'), config:{components:{Entry:{render:Renderer}}}};
    const view=render(element(props));
    const stale=controls;
    view.rerender(element({...props,data:{...data, content:[item('third')]}}));
    act(() => { stale.change(data); stale.select('second'); controls.select('unknown'); });
    expect(props.onChange).not.toHaveBeenCalled();
    expect(props.onSelect).not.toHaveBeenCalled();
});
it('reports a root selection once and does not echo repeated clicks', () => {
    const props = viewProps('first');
    render(element(props));
    const root = globalThis.document.querySelector('[data-canvas-slot]');
    fireEvent.pointerDown(root);
    fireEvent.pointerDown(root);
    expect(props.onSelect).toHaveBeenCalledExactlyOnceWith('');
});
