import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlideTimeline } from '../src/SlideTimeline';
afterEach(cleanup);
it('keeps generic timeline marker selection independent of seek and interval policy',()=>{
    const seek=vi.fn(),change=vi.fn(),select=vi.fn();
    render(<SlideTimeline intervals={[{id:'range',startSeconds:1,endSeconds:3}]} timeMs={1000} durationMs={5000}
        events={[{id:'a',atMs:2000,label:'First'},{id:'b',atMs:2000,label:'Second',endMs:3000,color:'red'}]}
        onSeek={seek} onIntervalChange={change} onSelect={vi.fn()} onSelectEvent={select}/>);
    fireEvent.change(screen.getByRole('combobox',{name:'Timeline events at 2 seconds'}),{target:{value:'b'}});expect(select).toHaveBeenCalledWith('b');expect(seek).not.toHaveBeenCalled();
    fireEvent.change(screen.getByRole('slider',{name:'Interval 1 show time'}),{target:{value:'2'}});expect(change).toHaveBeenCalledWith('range','start',2);
    fireEvent.change(screen.getByRole('slider',{name:'Slide time'}),{target:{value:'3000'}});expect(seek).toHaveBeenCalledWith(3000);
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
