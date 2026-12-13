import { act, renderHook } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { useSlideWorkspace } from '../src/useSlideWorkspace';
import { slideCommands } from '../src/slideCommands';
const slides = [ { id:'one', title:'One', durationMs:1000, transition:'none' as const }, { id:'two', title:'Two', durationMs:1000, transition:'none' as const } ];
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
