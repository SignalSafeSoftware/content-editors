import { act, cleanup, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CursorOverlay, visibleAnchorPoint, type CursorOverlayState } from '../src/CursorOverlay';
afterEach(()=>{cleanup();vi.restoreAllMocks();vi.unstubAllGlobals();});
function geometry(){vi.spyOn(HTMLElement.prototype,'getBoundingClientRect').mockImplementation(function(this:HTMLElement){const [x=0,y=0,w=100,h=100]=(this.dataset.rect??'0,0,100,100').split(',').map(Number);return new DOMRect(x,y,w,h);});}
const cursor:CursorOverlayState<string>={event:{id:'move',from:'a',to:'b',color:'red',rotationDegrees:10},progress:0.5,ringProgress:0.2};
it('measures scaled clipped visible anchors and rejects hidden or zero-area targets',()=>{
    geometry();const canvas=document.createElement('div'),parent=document.createElement('div'),target=document.createElement('div');canvas.append(parent);parent.append(target);document.body.append(canvas);
    canvas.dataset.rect='0,0,200,200';parent.dataset.rect='20,20,100,100';target.dataset.rect='0,0,100,100';parent.style.overflowX='hidden';parent.style.overflowY='clip';
    Object.defineProperties(canvas,{offsetWidth:{value:100},offsetHeight:{value:100}});expect(visibleAnchorPoint(target,canvas)).toEqual({x:30,y:30});
    parent.style.overflowX='visible';parent.style.overflowY='visible';expect(visibleAnchorPoint(target,canvas)).toBeDefined();
    target.hidden=true;expect(visibleAnchorPoint(target,canvas)).toBeUndefined();target.hidden=false;
    for(const [key,value] of [['display','none'],['visibility','hidden'],['opacity','0']] as const){target.style[key]=value;expect(visibleAnchorPoint(target,canvas)).toBeUndefined();target.style[key]='';}
    for(const key of ['display','visibility'] as const){parent.style[key]=key==='display'?'none':'hidden';expect(visibleAnchorPoint(target,canvas)).toBeUndefined();parent.style[key]='';}
    parent.hidden=true;expect(visibleAnchorPoint(target,canvas)).toBeUndefined();parent.hidden=false;
    parent.style.overflowX='hidden';parent.style.overflowY='clip';target.dataset.rect='200,200,10,10';expect(visibleAnchorPoint(target,canvas)).toBeUndefined();
    target.dataset.rect='20,20,10,10';canvas.dataset.rect='0,0,0,200';expect(visibleAnchorPoint(target,canvas)).toBeUndefined();canvas.dataset.rect='0,0,200,0';expect(visibleAnchorPoint(target,canvas)).toBeUndefined();canvas.remove();
});
it('animates generic anchors, tracks resizing and scroll, and clears unavailable cursor targets',()=>{
    geometry();const issue=vi.fn();let resize:()=>void=()=>{};
    vi.stubGlobal('ResizeObserver',class{constructor(callback:()=>void){resize=callback;}observe=vi.fn();unobserve=vi.fn();disconnect=vi.fn();});
    vi.stubGlobal('requestAnimationFrame',(callback:FrameRequestCallback)=>{callback(0);return 1;});vi.stubGlobal('cancelAnimationFrame',vi.fn());
    const resolve=(canvas:HTMLElement,id:string)=>canvas.querySelector<HTMLElement>(`[data-anchor="${id}"]`)??undefined;
    const view=render(<div data-rect="0,0,400,400"><span data-anchor="a" data-rect="0,0,100,100"/><span data-anchor="b" data-rect="100,100,100,100"/><CursorOverlay cursor={cursor} contextKey="one" resolve={resolve} onIssue={issue}/></div>);
    expect(view.container.querySelector('.lesson-demo-cursor')).toHaveStyle({left:'100px',top:'100px'});expect(view.container.querySelector('.lesson-demo-click')).not.toBeNull();
    act(()=>{resize();window.dispatchEvent(new Event('resize'));view.container.firstElementChild?.dispatchEvent(new Event('scroll'));});
    view.rerender(<div data-rect="0,0,400,400"><span data-anchor="a"/><CursorOverlay cursor={cursor} contextKey="two" resolve={resolve} reason={()=>'Missing target'} onIssue={issue}/></div>);
    expect(issue).toHaveBeenLastCalledWith('Missing target');expect(view.container.querySelector('.lesson-demo-cursor')).toBeNull();
    view.rerender(<div><CursorOverlay cursor={cursor} contextKey="three" resolve={()=>undefined} onIssue={issue}/></div>);expect(issue).toHaveBeenLastCalledWith('The cursor target is not visible.');
    view.rerender(<CursorOverlay contextKey="empty" resolve={resolve} onIssue={issue}/>);expect(issue).toHaveBeenLastCalledWith('');
});
it('supports reduced motion and platforms without optional media/resize APIs',()=>{
    geometry();let change:()=>void=()=>{};const media={matches:false,addEventListener:vi.fn((_name,callback)=>{change=callback;}),removeEventListener:vi.fn()};vi.stubGlobal('matchMedia',()=>media);vi.stubGlobal('ResizeObserver',undefined);
    const resolve=(canvas:HTMLElement)=>canvas.querySelector<HTMLElement>('span')??undefined;
    const view=render(<div><span/><CursorOverlay cursor={cursor} contextKey="one" resolve={resolve}/></div>);act(()=>{media.matches=true;change();});expect(view.container.querySelector('.lesson-demo-click')).toHaveStyle({width:'36px',opacity:'1'});
    view.unmount();expect(media.removeEventListener).toHaveBeenCalled();vi.stubGlobal('matchMedia',undefined);
    const noRing={...cursor,ringProgress:undefined};const next=render(<div><span/><CursorOverlay cursor={noRing} contextKey="two" resolve={resolve}/></div>);expect(next.container.querySelector('.lesson-demo-cursor')).not.toBeNull();expect(next.container.querySelector('.lesson-demo-click')).toBeNull();
});

it('remeasures changed anchor nodes and reports a missing origin independently of a missing target',async()=>{
    geometry();const issue=vi.fn();let resize:()=>void=()=>{};const unobserve=vi.fn();
    vi.stubGlobal('ResizeObserver',class{constructor(fn:()=>void){resize=fn;}observe=vi.fn();unobserve=unobserve;disconnect=vi.fn();});
    vi.stubGlobal('requestAnimationFrame',(fn:FrameRequestCallback)=>{fn(0);return 1;});vi.stubGlobal('cancelAnimationFrame',vi.fn());
    const resolve=(canvas:HTMLElement,id:string)=>canvas.querySelector<HTMLElement>(`[data-anchor="${id}"]`)??undefined;
    const view=render(<div><span data-anchor="a"/><span data-anchor="b"/><CursorOverlay cursor={cursor} contextKey="change" resolve={resolve} reason={anchor=>'Missing '+anchor} onIssue={issue}/></div>);
    const origin=view.container.querySelector<HTMLElement>('[data-anchor="a"]')!;
    await act(async()=>{origin.remove();});expect(unobserve).toHaveBeenCalledWith(origin);expect(issue).toHaveBeenLastCalledWith('Missing a');
    await act(async()=>{view.container.firstElementChild?.append(origin);origin.style.opacity='0.9';});
    act(()=>resize());expect(view.container.querySelector('.lesson-demo-cursor')).not.toBeNull();
});
