import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ContentEditor, type CanvasConfig, type CanvasData, type CanvasSlot } from '../../../../src/editor/canvas/ContentEditor';
import { canvasTree, destinations, moveItem } from '../../../../src/editor/canvas/canvasTree';

type Blocks = { Note: { text?: string }; Section: { items: CanvasSlot } };
const note = (id: string) => ({ type: 'Note' as const, props: { id, text: id }, readOnly: { text: true } });
const config: CanvasConfig<Blocks> = {
    components: {
        Note: { defaultProps: { text: 'Untitled' }, render: ({ text }) => <p>{text}</p> },
        Section: {
            inline: true,
            fields: { items: { type: 'slot', allow: ['Note'] } },
            render: ({items, puck}) => <section ref={puck.dragRef}>{items({as:'article'})}{puck.renderDropZone({zone:'extra'})}</section>,
        },
    },
};
const section = { type: 'Section' as const, props: { id: 'group', items: [note('child')] } };
const data: CanvasData<Blocks> = { root: {props: {}}, content: [note('first'), section], zones: { 'group:extra': [note('zone')] } };
const props = { config, data, selectedId: 'first', onChange: vi.fn(), onSelect: vi.fn() };
afterEach(() => { cleanup(); vi.clearAllMocks(); });
function text(name:string) {
    return screen.getByText(name,{selector:'p'});
}
it('moves a node through a named slot by keyboard, preserving document metadata and independent host selection', () => {
    render(<ContentEditor {...props} />);
    expect(text('zone')).toBeVisible();
    expect(text('child').closest('article')).toBeTruthy();
    const choice = screen.getByRole<HTMLOptionElement>('option', {name:'Before child'});
    fireEvent.change(screen.getByLabelText('Move selected component'), {target:{value:choice.value}});
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith({ ...data, content: [{...section,props:{ id:'group',items:[note('first'),note('child')]}}] });
    expect(text('first').closest('article')).toBeTruthy();
    expect(data.content).toHaveLength(2);
    expect(props.onSelect).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText('Canvas selection'), {target:{value:'group'}});
    expect(props.onSelect).toHaveBeenCalledWith('group');
});
it('uses a current, local drag session and prevents foreign or stale drops', () => {
    const view=render(<ContentEditor {...props}/>);
    fireEvent.drop(text('child'));
    fireEvent.dragStart(text('first'));
    fireEvent.dragEnd(text('first'));
    fireEvent.drop(text('child'));
    fireEvent.dragStart(text('first'));
    view.rerender(<ContentEditor {...props} data={{...data}} />);
    fireEvent.drop(text('child'));
    expect(props.onChange).not.toHaveBeenCalled();
    fireEvent.dragStart(text('first'));
    expect(fireEvent.dragOver(text('child'))).toBe(false);
    fireEvent.drop(text('child'));
    expect(props.onChange).toHaveBeenCalledTimes(1);
    expect(text('first').closest('article')).toBeTruthy();
});
it('accepts drops on empty slots, rejects recursive or ambiguous moves and supports host-owned controls', () => {
    const bare = { ...data, content: [note('first'), { ...section, props: {id:'group',items:[]} }] };
    const view = render(<ContentEditor {...props} data={bare} />);
    expect(text('first').parentElement).toHaveAttribute('data-selected', 'true');
    const slot=screen.getByRole('article');
    fireEvent.dragStart(slot);
    fireEvent.drop(slot);
    expect(props.onChange).not.toHaveBeenCalled();
    fireEvent.dragStart(text('first'));
    fireEvent.drop(slot);
    expect(text('first').closest('article')).toBe(slot);
    view.rerender(<ContentEditor {...props} moves={false} />);
    expect(screen.queryByLabelText('Canvas selection')).toBeNull();
    expect(text('first').parentElement).not.toHaveAttribute('data-selected');
    expect(screen.getByRole('article').closest('section')).toHaveAttribute('draggable','false');
    expect(destinations(canvasTree({...data,content:[note('x'),note('x')]},config),'x')).toEqual([]);
});
it('honors disallowed and allowed component lists and refuses unknown or out-of-range requests', () => {
    const restricted: CanvasConfig = { ...config, root:{fields:{
        first:{type:'slot',allow:['Section']}, second:{type:'slot',disallow:['Note']},
    }}};
    const tree=canvasTree(data,restricted);
    expect(destinations(tree,'first').map(target=>target.name)).not.toContain('[null,"first"]');
    expect(destinations(tree,'first').map(target=>target.name)).not.toContain('[null,"second"]');
    expect(moveItem(data,restricted,tree,'unknown','content',0)).toBeUndefined();
    expect(moveItem(data,restricted,tree,'first','content',4)).toBeUndefined();
    expect(moveItem(data,restricted,tree,'first','content',2)?.content.map(item=>item.props.id)).toEqual(['group','first']);
    expect(moveItem(data,restricted,tree,'group','content',0)?.content.map(item=>item.props.id)).toEqual(['group','first']);
});

it('keeps implicit root slots and default child slots when moving between parents', () => {
    type Root = { header: CanvasSlot };
    const headerConfig: CanvasConfig<Blocks,Root> = {
        ...config, root: {
            fields: { header: { type:'slot' } },
            defaultProps: { header:[note('default')] },
            render: ({ header:Header, children }) => <main><Header/>{children}</main>,
        },
    };
    const doc = {root:{},content:[note('one')]};
    render(<ContentEditor {...props} data={doc} config={headerConfig} selectedId="one"/>);
    const option = screen.getByRole<HTMLOptionElement>('option', {name:'Before default'});
    fireEvent.change(screen.getByLabelText('Move selected component'), {target:{value:option.value}});
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith({root:{props:{header:[note('one'),note('default')]}},content:[]});
    expect(text('default')).toBeVisible();
    expect(doc.content).toHaveLength(1);
});
it('omits unrendered and legacy descendant destinations', () => {
    const opaque = {...data, zones:{'group:extra':[{...section,props:{id:'nested',items:[]}}]}};
    const tree = canvasTree(opaque,config);
    expect(tree.slots.get('["nested","items"]')?.parents).toEqual(['group','nested']);
    expect(destinations(tree,'group').map(target=>target.name)).not.toContain('["nested","items"]');
    expect(moveItem(opaque,config,tree,'group','["nested","items"]',0)).toBeUndefined();
    const hidden: CanvasConfig = {...config,root:{ fields:{header:{type:'slot'}} }};
    render(<ContentEditor {...props} config={hidden} />);
    expect(screen.queryByText('End of [null,"header"]')).toBeNull();
});
it('prevents moves through both keyboard and drag when the host denies dragging', () => {
    const locked: CanvasConfig<Blocks>={components:{
        Note:{...config.components.Note,permissions:{drag:false}},
        Section:{...config.components.Section,permissions:{drag:false}},
    }};
    render(<ContentEditor {...props} config={locked} />);
    expect(screen.getByLabelText('Move selected component')).toBeDisabled();
    expect(text('first').parentElement).toHaveAttribute('draggable','false');
    expect(screen.getByRole('article').closest('section')).toHaveAttribute('draggable','false');
    fireEvent.dragStart(text('first'));
    fireEvent.drop(text('child'));
    expect(props.onChange).not.toHaveBeenCalled();
});
it('ignores missing destinations, drags outside components and drops outside slots', () => {
    const view = render(<ContentEditor {...props} data={{ root:{}, content:[section,note('first')] }} />);
    const slot = view.container.querySelector('[data-canvas-slot="content"]')!;
    fireEvent.dragStart(slot);
    expect(fireEvent.dragOver(slot)).toBe(true);
    fireEvent.dragStart(text('first'));
    fireEvent.drop(slot.parentElement!);
    fireEvent.change(screen.getByLabelText('Move selected component'),{target:{value:''}});
    expect(props.onChange).not.toHaveBeenCalled();
});

it('retains focused inputs in a component-mounted slot through unrelated selection and external edits', () => {
    type Root = { header: CanvasSlot };
    const headerConfig: CanvasConfig<Blocks,Root> = {
        components:{...config.components, Note:{render:({id})=><input aria-label={id} />}},
        root:{ fields:{header:{type:'slot'}}, render:({header: Header, children})=><main><Header/>{children}</main> },
    };
    const doc = {root:{props:{header:[note('one')]}},content:[note('first')]};
    const view = render(<ContentEditor {...props} data={doc} config={headerConfig} selectedId="one"/>);
    const input = screen.getByLabelText('one');
    input.focus();
    view.rerender(<ContentEditor {...props} data={{...doc}} config={headerConfig} selectedId="first"/>);
    expect(input).toHaveFocus();
    expect(screen.getByLabelText('one')).toBe(input);
});

it('does not project an ambiguous zone under two renderers that share the same legacy key', () => {
    const shared: CanvasConfig = {components:{
        Group:{render:({id,puck}) => <section>{puck.renderDropZone({zone:id === 'a' ? 'b:extra' : 'extra'})}</section>},
        Note:config.components.Note,
    }};
    const doc={root:{},content:['a','a:b'].map(id => ({type:'Group',props:{id}})),zones:{'a:b:extra':[note('ambiguous')]}};
    const view = render(<ContentEditor {...props} config={shared} data={doc} />);
    expect(screen.queryAllByText('ambiguous', {selector:'p'})).toHaveLength(0);
    expect(doc.zones['a:b:extra']).toEqual([note('ambiguous')]);
    view.rerender(<ContentEditor {...props} config={shared} data={{...doc,content:doc.content.slice(0,1)}} />);
    expect(text('ambiguous')).toBeVisible();
});

it.each(['items', 'extra'])('rejects a drag retargeted from a locked %s child to its draggable parent', field => {
    const locked = {...section,readOnly:{[field]:true}};
    render(<ContentEditor {...props} data={{...data,content:[note('first'),locked]}} />);
    const child = text(field === 'items' ? 'child' : 'zone');
    const parent = child.closest('section')!;
    expect(child.parentElement).toHaveAttribute('draggable','false');
    expect(parent).toHaveAttribute('draggable','true');
    fireEvent.pointerDown(child);
    expect(fireEvent.dragStart(parent)).toBe(false);
    fireEvent.drop(text('first'));
    expect(props.onChange).not.toHaveBeenCalled();
    fireEvent.pointerDown(parent);
    expect(fireEvent.dragStart(parent)).toBe(true);
    fireEvent.drop(text('first'));
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith({...data,content:[locked,note('first')]});
});

it('clears released and cancelled presses and permits dragging a nested child itself', () => {
    render(<ContentEditor {...props} />);
    const child = text('child');
    fireEvent.pointerDown(text('zone'));
    fireEvent.pointerUp(text('zone'));
    expect(fireEvent.dragStart(child)).toBe(true);
    fireEvent.dragEnd(child);
    fireEvent.pointerDown(text('zone'));
    fireEvent.pointerCancel(text('zone'));
    expect(fireEvent.dragStart(child)).toBe(true);
    fireEvent.dragEnd(child);
    fireEvent.pointerDown(child);
    expect(fireEvent.dragStart(child)).toBe(true);
    fireEvent.drop(text('first'));
    expect(props.onChange).toHaveBeenCalledTimes(1);
    expect(text('child').closest('article')).toBeNull();
});
