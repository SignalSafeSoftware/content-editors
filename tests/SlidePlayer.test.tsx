import { expectRenderError } from './expectRenderError';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { SlidePlayer } from '../src/SlidePlayer';
import { usePlayback } from '../src/usePlayback';
import type { Slide, SlideDeck } from '../src/deck';
vi.mock('../src/usePlayback', () => ({ usePlayback: vi.fn() }));
const playback = { timeMs: 123, playing: false, speed: 1, revision: 0, pause: vi.fn(), seek: vi.fn(), setSpeed: vi.fn(), play: vi.fn() };
const one: Slide = { id: 'one', title: 'One', durationMs: 1000, transition: 'none' };
const two: Slide = { ...one, id: 'two', title: 'Two' };
const deck: SlideDeck<Slide, string> = { slides: [one, two], content: { one: 'First', two: 'Second' } };
beforeEach(() => { vi.clearAllMocks(); vi.mocked(usePlayback).mockReturnValue(playback); });
afterEach(cleanup);
it('navigates an independent presentation, exposes the clock to content and retains the source deck', () => {
    const original = structuredClone(deck);
    const change = vi.fn(), complete = vi.fn();
    render(<SlidePlayer deck={deck} onSlideChange={change} onComplete={complete}
        renderSlide={(slide, content, clock) => <p>{slide.title}: {content}: {clock.timeMs}: volume {clock.volume}</p>} />);
    expect(screen.getByText('One: First: 123: volume 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByText('Two: Second: 123: volume 1')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeDisabled();
    expect(change).toHaveBeenLastCalledWith('two');
    vi.mocked(usePlayback).mock.calls.at(-1)?.[3]?.();
    expect(complete).toHaveBeenCalledWith(two);
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(change).toHaveBeenLastCalledWith('one');
    expect(playback.pause).toHaveBeenCalledTimes(2);
    fireEvent.change(screen.getByLabelText('Narration volume'), { target: { value: '0.5' } });
    expect(screen.getByLabelText('Narration volume')).toHaveValue('0.5');
    expect(screen.getByText('One: First: 123: volume 0.5')).toBeInTheDocument();
    expect(deck).toEqual(original);
});
it('supports controlled selection and narration gates while recovering a removed selection', () => {
    const view = render(<SlidePlayer deck={deck} slideId="two" narrationBusy renderSlide={(_slide, content) => <p>{content}</p>} />);
    expect(screen.getByText('Second')).toBeInTheDocument();
    expect(usePlayback).toHaveBeenLastCalledWith(1000, 'two', true, expect.any(Function));
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(screen.getByText('Second')).toBeInTheDocument();
    vi.mocked(usePlayback).mock.calls.at(-1)?.[3]?.();
    view.rerender(<SlidePlayer deck={{ slides: [two], content: { two: 'Retained' } }} renderSlide={(_slide, content) => <p>{content}</p>} />);
    expect(screen.getByText('Retained')).toBeInTheDocument();
});
it('rejects an empty deck and mismatched content instead of silently dropping authored data', () => {
    expectRenderError(() => render(<SlidePlayer deck={{ slides: [], content: {} }} renderSlide={() => null} />), 'Invalid slide identities or content mapping.', 'SlidePlayer');
    expectRenderError(() => render(<SlidePlayer deck={{ slides: [one], content: {} }} renderSlide={() => null} />), 'Invalid slide identities or content mapping.', 'SlidePlayer');
});
