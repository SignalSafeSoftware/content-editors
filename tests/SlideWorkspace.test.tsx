import { expectRenderError } from './expectRenderError';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useSlideWorkspace } from '../src/useSlideWorkspace';
import { SlideWorkspace } from '../src/SlideWorkspace';
import { SlideCollectionPanel } from '../src/SlideCollectionPanel';
import { SlideIssuesPanel } from '../src/SlideIssuesPanel';
import { CopyComponentDialog } from '../src/CopyComponentDialog';
import { slideCommands } from '../src/slideCommands';
import { SlideTimeline } from '../src/SlideTimeline';
const slides = [ { id:'one', title:'One', durationMs:1000, transition:'none' as const }, { id:'two', title:'Two', durationMs:1000, transition:'none' as const } ];
beforeEach(() => { vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} }); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it('preserves selected slide fallback, preview callbacks and keyboard editing state', () => {
    const preview=vi.fn();
    const state=renderHook(({items})=>useSlideWorkspace(items,false,preview),{initialProps:{items:slides}});
    act(()=>{state.result.current.select(1);state.result.current.changePreview(true);});
    expect(state.result.current.index).toBe(1);expect(state.result.current.editing).toBe(false);expect(preview).toHaveBeenCalledWith(true);
    state.rerender({items:[slides[0]]});expect(state.result.current.index).toBe(0);
    act(()=>state.result.current.openComponentPicker());expect(state.result.current.addOpen).toBe(true);
});
it('renders shared workspace slots, issues and collection actions with stable focus routing',()=>{
    const selectIssue=vi.fn(),add=vi.fn(),duplicate=vi.fn(),move=vi.fn(),remove=vi.fn();
    function Example(){const workspace=useSlideWorkspace(slides);return <SlideWorkspace workspace={workspace} readOnly={false}
        tools={<button>Host command</button>} issues={<SlideIssuesPanel issues={[{id:'bad',title:'Validation',message:'Invalid value',severity:'danger',onSelect:selectIssue}]} />}
        collection={<SlideCollectionPanel slides={slides} workspace={workspace} readOnly={false} canAdd title={item=>item.title}
            renderThumbnail={item=><span>{item.title} thumbnail</span>} onAdd={add} onDuplicate={duplicate} onMove={move} onRemove={remove} onReorder={vi.fn()} onAddContent={vi.fn()}>
            <div ref={workspace.setTree}><button data-outline-block>Child</button></div>
        </SlideCollectionPanel>}><p>Current {workspace.index}</p></SlideWorkspace>;}
    render(<Example/>);fireEvent.click(screen.getByText('Validation'));expect(selectIssue).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button',{name:'Add slide'}));expect(add).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button',{name:'Duplicate slide'}));expect(duplicate).toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('button',{name:'01 One'}),{key:'ArrowDown'});expect(screen.getByText('Current 1')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button',{name:'Slide overview'}));expect(screen.getByText('Two thumbnail')).toBeInTheDocument();
});
it('renders empty issues and copy validation without dismissing rejected operations',()=>{
    const close=vi.fn(),copy=vi.fn(()=> 'Unavailable');
    render(<><SlideIssuesPanel issues={[]} /><CopyComponentDialog slides={slides} sourceId="one" canCreate={false} onClose={close} onCopy={copy}/></>);
    expect(screen.getByText('No issues')).toBeInTheDocument();expect(screen.getByRole('option',{name:'New slide'})).toBeDisabled();
    fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(screen.getByRole('alert')).toHaveTextContent('Unavailable');expect(close).not.toHaveBeenCalled();
    copy.mockReturnValueOnce('');fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(close).toHaveBeenCalled();
});
it('keeps generic timeline marker selection independent of seek and interval policy',()=>{
    const seek=vi.fn(),change=vi.fn(),select=vi.fn();
    render(<SlideTimeline intervals={[{id:'range',startSeconds:1,endSeconds:3}]} timeMs={1000} durationMs={5000}
        events={[{id:'a',atMs:2000,label:'First'},{id:'b',atMs:2000,label:'Second',endMs:3000,color:'red'}]}
        onSeek={seek} onIntervalChange={change} onSelect={vi.fn()} onSelectEvent={select}/>);
    fireEvent.change(screen.getByRole('combobox',{name:'Timeline events at 2 seconds'}),{target:{value:'b'}});expect(select).toHaveBeenCalledWith('b');expect(seek).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole('slider',{name:'Interval 1 show time'}),{target:{value:'2'}});expect(change).toHaveBeenCalledWith('range','start',2);
    fireEvent.change(screen.getByRole('slider',{name:'Slide time'}),{target:{value:'3000'}});expect(seek).toHaveBeenCalledWith(3000);
});

it('runs guarded deck commands using host factories while preserving content and selected identity',()=>{
    const change=vi.fn();
    const state=renderHook(()=>useSlideWorkspace(slides));
    const deck={slides,content:{one:'one',two:'two'}};
    const make=(editing=true,canAdd=true)=>slideCommands({deck,workspace:{...state.result.current,editing},canAdd,onChange:change,
        create:()=>({slide:{...slides[0],id:'new'},content:'new'}),duplicate:source=>({slide:{...source,id:'copy'},content:'copy'})});
    act(()=>{make(false).add();make(false).duplicate();make(false).remove();make(false).move(1);make(false).reorder('one','two');make(true,false).add();make(true,false).duplicate();make().duplicate(99);make().move(-1);make().move(3);make().reorder('missing','two');make().reorder('one','one');});
    expect(change).not.toHaveBeenCalled();
    act(()=>slideCommands({deck:{slides,content:{} as Record<string,string>},workspace:state.result.current,canAdd:true,onChange:change,create:()=>({slide:slides[0],content:''}),duplicate:()=>{throw new Error('Missing content must not reach factory');}}).duplicate());
    expect(change).not.toHaveBeenCalled();
    act(()=>slideCommands({deck:{slides,content:{one:undefined,two:undefined}},workspace:state.result.current,canAdd:true,onChange:change,create:()=>({slide:slides[0],content:undefined}),duplicate:()=>undefined}).duplicate());
    expect(change).not.toHaveBeenCalled();
    act(()=>make().add());expect(change).toHaveBeenLastCalledWith(expect.objectContaining({content:expect.objectContaining({new:'new'})}),'Slide added');
    act(()=>make().duplicate(0));expect(change).toHaveBeenLastCalledWith(expect.objectContaining({slides:expect.arrayContaining([expect.objectContaining({id:'copy'})])}),'Slide duplicated');
    act(()=>make().move(1,0));expect(change.mock.lastCall?.[0].slides[0].id).toBe('two');
    act(()=>make().reorder('two','one'));expect(state.result.current.moveAnnouncement).toContain('Slide order updated. Two');
    act(()=>make().remove(1));expect(change.mock.lastCall?.[0].content).toEqual({one:'one'});
    change.mockClear();
    act(()=>slideCommands({deck:{slides:[slides[0]],content:{one:'one'}},workspace:state.result.current,canAdd:true,onChange:change,create:()=>({slide:slides[0],content:''}),duplicate:()=>({slide:slides[0],content:''})}).remove());expect(change).not.toHaveBeenCalled();
});
it('handles generic ruler selection, pointer bounds, invalid intervals and optional marker callbacks',()=>{
    const seek=vi.fn(),select=vi.fn(),change=vi.fn();
    const props={intervals:[],timeMs:0,durationMs:5000,onSeek:seek,onIntervalChange:change,onSelect:select};
    const view=render(<SlideTimeline {...props}/>);expect(view.container).toBeEmptyDOMElement();
    view.rerender(<SlideTimeline {...props} events={[{id:'a',atMs:1000,label:'A'}]}/>);
    const track=screen.getByRole('slider',{name:'Slide time'}).parentElement!;
    vi.spyOn(track,'getBoundingClientRect').mockReturnValue(new DOMRect(100,0,400,20));Object.defineProperties(track,{clientWidth:{configurable:true,value:400},clientLeft:{value:2}});
    fireEvent(track,new MouseEvent('pointerdown',{bubbles:true,clientX:302}));expect(seek).toHaveBeenLastCalledWith(2500);
    fireEvent(track,new MouseEvent('pointerdown',{bubbles:true,clientX:0}));expect(seek).toHaveBeenLastCalledWith(0);
    fireEvent(track,new MouseEvent('pointerdown',{bubbles:true,clientX:900}));expect(seek).toHaveBeenLastCalledWith(5000);
    seek.mockClear();fireEvent.pointerDown(screen.getByRole('button',{name:'Select timeline event 1'}));expect(seek).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button',{name:'Select timeline event 1'}));
    Object.defineProperty(track,'clientWidth',{value:0});fireEvent.pointerDown(track);expect(seek).not.toHaveBeenCalled();
    view.rerender(<SlideTimeline {...props} intervals={[{id:'a',text:'First',startSeconds:6,endSeconds:7},{id:'b',startSeconds:5,endSeconds:4}]}
        events={[{id:'a',atMs:1000,label:'A'},{id:'b',atMs:1000,label:'B',endMs:2000,color:'red'}]} selectedEventId="b"/>);
    fireEvent.change(screen.getByRole('combobox',{name:'Interval timing selection'}),{target:{value:'b'}});expect(select).toHaveBeenCalledWith('b');
    expect(screen.getByText(/Timing extends outside/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole('slider',{name:'Interval 2 hide time'}),{target:{value:'3'}});expect(change).toHaveBeenLastCalledWith('b','end',3);
    const group=screen.getByRole('combobox',{name:'Timeline events at 1 seconds'});fireEvent.change(group,{target:{value:''}});fireEvent.change(group,{target:{value:'a'}});
});
it('keeps toolbar portals and read-only collection policy scoped to each workspace',()=>{
    const portal=document.createElement('div');document.body.append(portal);
    const move=vi.fn();
    function Example({readOnly=false}:{readOnly?:boolean}){const workspace=useSlideWorkspace(slides,readOnly);return <SlideWorkspace workspace={workspace} readOnly={readOnly} controlsTarget={portal} tools={<button>Portable tool</button>}
        collection={<SlideCollectionPanel slides={slides} workspace={workspace} readOnly={readOnly} canAdd={false} renderThumbnail={()=>null} onAdd={vi.fn()} onDuplicate={vi.fn()} onMove={move} onRemove={vi.fn()} onReorder={vi.fn()} onAddContent={vi.fn()}/>}><p>{workspace.index}</p></SlideWorkspace>;}
    const view=render(<Example/>);expect(portal).toHaveTextContent('Portable tool');
    const first=screen.getByRole('button',{name:'01 One'});
    for(const key of ['ArrowLeft','ArrowRight','Enter','F2','x'])fireEvent.keyDown(first,{key});
    fireEvent.keyDown(first,{key:'ArrowDown',altKey:true});fireEvent.keyDown(first,{key:'d',ctrlKey:true});fireEvent.keyDown(first,{key:'Delete'});
    fireEvent.click(screen.getByRole('button',{name:/(?:Expand|Collapse) slide 1/}));fireEvent.click(screen.getByRole('button',{name:/(?:Expand|Collapse) slide 2/}));
    view.rerender(<Example readOnly/>);expect(portal).toBeEmptyDOMElement();expect(screen.queryByRole('button',{name:'Add slide'})).not.toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole('button',{name:'01 One'}),{key:'Delete'});fireEvent.keyDown(screen.getByRole('button',{name:'01 One'}),{key:'ArrowDown'});
    portal.remove();
});

it('applies copy destination changes and permits a new slide when it is the only option',()=>{
    const copy=vi.fn(()=>undefined),close=vi.fn();
    render(<CopyComponentDialog slides={[slides[0]]} sourceId="one" onClose={close} onCopy={copy}/>);
    fireEvent.change(screen.getByRole('combobox'),{target:{value:''}});fireEvent.click(screen.getByRole('button',{name:'Copy component'}));expect(copy).toHaveBeenCalledWith('');
    fireEvent.click(screen.getByRole('button',{name:'Cancel'}));expect(close).toHaveBeenCalled();
});
it('restores requested inspector/child focus and plays the complete deck continuously',()=>{
    const callbacks=new Map<number,FrameRequestCallback>();let id=0;
    vi.stubGlobal('requestAnimationFrame',(callback:FrameRequestCallback)=>{callbacks.set(++id,callback);return id;});vi.stubGlobal('cancelAnimationFrame',(id:number)=>callbacks.delete(id));
    let workspace:ReturnType<typeof useSlideWorkspace<typeof slides[number]>>;
    function Example(){workspace=useSlideWorkspace(slides);return <section ref={workspace.root}><div ref={workspace.setInspector}><input aria-label="Inspector"/></div><div ref={workspace.setTree}><button data-outline-block>Child target</button></div><button data-outline-collection="one">Row</button></section>;}
    render(<Example/>);
    const tick=(time:number)=>act(()=>{const pending=[...callbacks.values()];callbacks.clear();pending.forEach(fn=>fn(time));});
    act(()=>{workspace.requestSlideFocus('one','inspector');workspace.select(0);});tick(0);expect(screen.getByLabelText('Inspector')).toHaveFocus();
    act(()=>{workspace.requestSlideFocus('one','child');workspace.select(0);});tick(0);expect(screen.getByText('Child target')).toHaveFocus();
    act(()=>workspace.setContinuous(true));tick(0);tick(1100);expect(workspace.index).toBe(1);tick(1200);tick(2300);expect(workspace.continuous).toBe(false);
    cleanup();vi.unstubAllGlobals();
});
it('rejects an empty collection and ignores edit-target keyboard shortcuts',()=>{
    function Empty(){const workspace=useSlideWorkspace([]);return <SlideCollectionPanel slides={[]} workspace={workspace} readOnly={false} canAdd renderThumbnail={()=>null} onAdd={vi.fn()} onDuplicate={vi.fn()} onMove={vi.fn()} onRemove={vi.fn()} onReorder={vi.fn()} onAddContent={vi.fn()}/>;}
    expectRenderError(() => render(<Empty/>), 'A slide collection must contain a slide.', 'SlideCollectionPanel');
    const {result}=renderHook(()=>useSlideWorkspace(slides));
    const view=render(<SlideCollectionPanel slides={slides} workspace={result.current} readOnly={false} canAdd renderThumbnail={()=>null} onAdd={vi.fn()} onDuplicate={vi.fn()} onMove={vi.fn()} onRemove={vi.fn()} onReorder={vi.fn()} onAddContent={vi.fn()}><input aria-label="Editing target"/></SlideCollectionPanel>);
    fireEvent.keyDown(screen.getByLabelText('Editing target'),{key:'Delete'});view.unmount();
});
it('styles a single colored motion marker and expands the current selected row to its child',()=>{
    const {result}=renderHook(()=>useSlideWorkspace(slides));
    render(<><SlideTimeline intervals={[]} events={[{id:'move',atMs:1,label:'Motion',color:'red',endMs:2}]} durationMs={1000} timeMs={0} onSeek={vi.fn()} onIntervalChange={vi.fn()} onSelect={vi.fn()}/><SlideCollectionPanel slides={slides} workspace={result.current} readOnly={false} canAdd renderThumbnail={()=>null} onAdd={vi.fn()} onDuplicate={vi.fn()} onMove={vi.fn()} onRemove={vi.fn()} onReorder={vi.fn()} onAddContent={vi.fn()}/></>);
    fireEvent.keyDown(screen.getByRole('button',{name:'01 One'}),{key:'ArrowRight'});
    expect(screen.getByRole('button',{name:'Select timeline event 1'}).style.background).toBe('red');
});

it('does not interpret editing controls bubbling through a collection row as slide commands',()=>{
    const remove=vi.fn(),duplicate=vi.fn(),move=vi.fn();
    function Example(){const workspace=useSlideWorkspace(slides);return <SlideCollectionPanel slides={slides} workspace={workspace} readOnly={false} canAdd renderThumbnail={()=>null} onAdd={vi.fn()} onDuplicate={duplicate} onMove={move} onRemove={remove} onReorder={vi.fn()} onAddContent={vi.fn()}/>;}
    render(<Example/>);const row=screen.getByRole('button',{name:'01 One'});const input=document.createElement('input');row.append(input);
    for(const key of ['Delete','ArrowDown','d'])fireEvent.keyDown(input,{key,ctrlKey:true});
    expect(remove).not.toHaveBeenCalled();expect(duplicate).not.toHaveBeenCalled();expect(move).not.toHaveBeenCalled();
});
