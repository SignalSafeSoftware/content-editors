import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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
    expect(() => render(<SlideEditor deck={{ slides: [], content: {} }} renderSlide={() => null} />)).toThrow('must contain a slide');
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
