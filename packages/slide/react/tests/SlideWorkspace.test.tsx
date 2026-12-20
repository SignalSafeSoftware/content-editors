import { expectRenderError } from './expectRenderError';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useSlideWorkspace } from '../src/useSlideWorkspace';
import { SlideWorkspace } from '../src/SlideWorkspace';
import { SlideCollectionPanel } from '../src/SlideCollectionPanel';
import { SlideIssuesPanel } from '../src/SlideIssuesPanel';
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

it('restores requested inspector/child focus and plays the complete deck continuously',()=>{
    const callbacks=new Map<number,FrameRequestCallback>();let id=0;
    vi.stubGlobal('requestAnimationFrame',(callback:FrameRequestCallback)=>{callbacks.set(++id,callback);return id;});vi.stubGlobal('cancelAnimationFrame',(id:number)=>callbacks.delete(id));
    let workspace!:ReturnType<typeof useSlideWorkspace<typeof slides[number]>>;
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

it('accepts an explicit authoring layout contract without inspecting child markup', () => {
    const workspace = { root: { current: null }, editing: true, preview: false, moveAnnouncement: '', setInspector: vi.fn() };
    const view = render(<SlideWorkspace workspace={workspace} readOnly={false} collection={<p>Slides</p>} authoring={{ playbackVisible: false }}><p>Custom content owner</p></SlideWorkspace>);
    expect(view.container.querySelector('.lesson-slide-center')).toHaveAttribute('data-authoring', 'true');
    expect(view.container.querySelector('.lesson-slide-center')).toHaveAttribute('data-playback-visible', 'false');
    view.rerender(<SlideWorkspace workspace={workspace} readOnly={false} collection={null} authoring={{ playbackVisible: true }}>{null}</SlideWorkspace>);
    expect(view.container.querySelector('.lesson-slide-center')).toHaveAttribute('data-playback-visible', 'true');
});
