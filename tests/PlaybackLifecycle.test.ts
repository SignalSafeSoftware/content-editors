import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { usePlayback } from '@signalsafe/slide-editor-react/usePlayback';

let nextFrame = 0;
let frames: Map<number, FrameRequestCallback>;
beforeEach(() => {
    nextFrame = 0;
    frames = new Map();
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        frames.set(++nextFrame, callback);
        return nextFrame;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
});
afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});
function tick(now: number) {
    act(() => {
        const pending = [...frames.values()];
        frames.clear();
        pending.forEach((callback) => callback(now));
    });
}

it('completes once, clamps elapsed time and restarts a finished slide with a fresh anchor', () => {
    const complete = vi.fn();
    const { result, unmount } = renderHook(() => usePlayback(100, 'first', false, complete));
    act(() => result.current.play());
    tick(50);
    expect(result.current.timeMs).toBe(0);
    tick(200);
    expect(result.current.timeMs).toBe(100);
    expect(result.current.playing).toBe(false);
    expect(complete).toHaveBeenCalledOnce();
    expect(frames.size).toBe(0);
    act(() => result.current.play());
    expect(result.current.timeMs).toBe(0);
    tick(1000);
    expect(result.current.timeMs).toBe(0);
    tick(1025);
    expect(result.current.timeMs).toBe(25);
    act(() => result.current.setSpeed(2));
    tick(2000);
    tick(2020);
    expect(result.current.timeMs).toBe(65);
    unmount();
    expect(frames.size).toBe(0);
});

it('waits for narration at the final frame and uses the latest completion callback', () => {
    const first = vi.fn();
    const latest = vi.fn();
    const { result, rerender } = renderHook(
        ({ busy, onComplete }) => usePlayback(10, 'first', busy, onComplete),
        { initialProps: { busy: true, onComplete: first } },
    );
    act(() => result.current.play());
    tick(0);
    tick(20);
    expect(result.current.timeMs).toBe(10);
    expect(result.current.playing).toBe(true);
    expect(first).not.toHaveBeenCalled();
    act(() => result.current.pause());
    act(() => result.current.play());
    expect(result.current.timeMs).toBe(10);
    rerender({ busy: false, onComplete: latest });
    expect(latest).toHaveBeenCalledOnce();
    expect(first).not.toHaveBeenCalled();
    expect(result.current.playing).toBe(false);
});

it('safely completes without a callback and resets position when slide or duration changes', () => {
    const { result, rerender } = renderHook(({ duration, slide }) => usePlayback(duration, slide), {
        initialProps: { duration: 10, slide: 'first' },
    });
    act(() => result.current.seek(-10));
    expect(result.current.timeMs).toBe(0);
    act(() => result.current.seek(100));
    expect(result.current.timeMs).toBe(10);
    act(() => result.current.play());
    tick(0);
    tick(20);
    expect(result.current.playing).toBe(false);
    act(() => result.current.seek(5));
    rerender({ duration: 10, slide: 'second' });
    expect(result.current.timeMs).toBe(0);
    act(() => result.current.seek(5));
    rerender({ duration: 20, slide: 'second' });
    expect(result.current.timeMs).toBe(0);
});

it('pauses only when the document becomes hidden and removes the listener at unmount', () => {
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    const { result, unmount } = renderHook(() => usePlayback(100, 'first'));
    act(() => result.current.play());
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    expect(result.current.playing).toBe(true);
    hidden.mockReturnValue(true);
    act(() => document.dispatchEvent(new Event('visibilitychange')));
    expect(result.current.playing).toBe(false);
    expect(frames.size).toBe(0);
    unmount();
    expect(() => document.dispatchEvent(new Event('visibilitychange'))).not.toThrow();
});
