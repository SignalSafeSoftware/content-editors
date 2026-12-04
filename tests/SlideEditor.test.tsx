import { expectRenderError } from './expectRenderError';
import { useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlideEditor } from '../src/SlideEditor';
import type { SlideDeck, Slide } from '../src/deck';
afterEach(cleanup);
const first: Slide = { id: 'one', title: 'One', durationMs: 1000, transition: 'none' };
function Example() {
    const [deck, change] = useState<SlideDeck<Slide, string>>({ slides: [first], content: { one: 'Original' } });
    return <SlideEditor deck={deck} onChange={change} createSlide={() => ({ slide: { ...first, id: 'two', title: 'Two' }, content: 'New' })}
        duplicateSlide={(slide, content) => ({ slide: { ...slide, id: 'copy', title: 'Copy' }, content })}
        renderSlide={(slide, content, _time, update) => <label>{slide.title}<input aria-label="Slide text" value={content} onChange={event => update(event.target.value)} /></label>} />;
}
it('edits an independent controlled deck, adds/copies/removes slides and renders authored content', () => {
    render(<Example />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Slide text' }), { target: { value: 'Changed' } });
    expect(screen.getByRole('textbox')).toHaveValue('Changed');
    fireEvent.click(screen.getByRole('button', { name: 'Add slide' }));
    expect(screen.getByRole('textbox')).toHaveValue('New');
    fireEvent.click(screen.getByRole('button', { name: 'Duplicate slide 2' }));
    expect(screen.getByRole('textbox')).toHaveValue('New');
    fireEvent.click(screen.getByRole('button', { name: 'Remove slide 3' }));
    expect(screen.getByRole('textbox')).toHaveValue('Changed');
});
it('prevents mutations in read-only mode and rejects empty presentations', () => {
    const change = vi.fn();
    render(<SlideEditor deck={{ slides: [first], content: { one: 'Original' } }} readOnly onChange={change}
        renderSlide={(_slide, text, _time, update) => <button onClick={() => update('Changed')}>{text}</button>} />);
    fireEvent.click(screen.getByRole('button', { name: 'Original' }));
    expect(change).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Add slide' })).toBeNull();
    expectRenderError(() => render(<SlideEditor deck={{ slides: [], content: {} }} renderSlide={() => null} />), 'A presentation must contain a slide.', 'SlideEditor');
});
it('selects and reorders through the outline and forwards volume changes', () => {
    const second = { ...first, id: 'two', title: 'Two' };
    const change = vi.fn();
    render(<SlideEditor deck={{ slides: [first, second], content: { one: 'First', two: 'Second' } }} onChange={change} renderSlide={(_slide, text) => <p>{text}</p>} />);
    fireEvent.click(screen.getByRole('button', { name: '02 Two' }));expect(screen.getByText('Second')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Expand slide 1' }));expect(screen.getByText('First')).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole('button', { name: 'Reorder slide 1' }), { key: 'ArrowDown', altKey: true });
    expect(change.mock.calls[0][0].slides[0].id).toBe('two');
    fireEvent.change(screen.getByLabelText('Narration volume'), { target: { value: '0.5' } });
    expect(screen.getByLabelText('Narration volume')).toHaveValue('0.5');
});

it('keeps selection by identity across reorders and preceding deletions, falling back to the first slide only if selected identity disappears',()=>{
    const second={...first,id:'two',title:'Two'},third={...first,id:'three',title:'Three'};
    const content={one:'First body',two:'Second body',three:'Third body'};
    const props={onChange:vi.fn(),renderSlide:(_slide:Slide,text:string)=><p>{text}</p>};
    const view=render(<SlideEditor {...props} deck={{slides:[first,second,third],content}}/>);
    fireEvent.click(screen.getByRole('button',{name:'02 Two'}));expect(screen.getByText('Second body')).toBeInTheDocument();
    view.rerender(<SlideEditor {...props} deck={{slides:[third,first,second],content}}/>);expect(screen.getByText('Second body')).toBeInTheDocument();
    view.rerender(<SlideEditor {...props} deck={{slides:[first,second,third],content}}/>);
    view.rerender(<SlideEditor {...props} deck={{slides:[second,third],content:{two:content.two,three:content.three}}}/>);expect(screen.getByText('Second body')).toBeInTheDocument();
    view.rerender(<SlideEditor {...props} deck={{slides:[first,third],content:{one:content.one,three:content.three}}}/>);expect(screen.getByText('First body')).toBeInTheDocument();
});
it('finishes ordinary playback on the selected slide without navigating or resetting its completed clock',()=>{
    let next=0;const frames=new Map<number,FrameRequestCallback>();
    vi.stubGlobal('requestAnimationFrame',(callback:FrameRequestCallback)=>{frames.set(++next,callback);return next;});vi.stubGlobal('cancelAnimationFrame',(id:number)=>frames.delete(id));
    const second={...first,id:'two',title:'Two'};
    render(<SlideEditor deck={{slides:[first,second],content:{one:'First body',two:'Second body'}}}
        renderSlide={(slide,text,time,_update,playback)=><><p>{text}</p><output aria-label="Clock">{slide.id}:{time}:{String(playback.playing)}</output><button onClick={playback.play}>Start current</button></>}/>);
    const tick=(time:number)=>act(()=>{const pending=[...frames.values()];frames.clear();pending.forEach(callback=>callback(time));});
    fireEvent.click(screen.getByRole('button',{name:'Start current'}));tick(0);tick(1100);
    expect(screen.getByText('First body')).toBeInTheDocument();expect(screen.getByLabelText('Clock')).toHaveTextContent('one:1000:false');
    cleanup();vi.unstubAllGlobals();
});
