import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useCanvasOverflow } from '../src/useCanvasOverflow';
afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});
it('owns measurement resources even when its optional notification callback is omitted', () => {
    const element = document.createElement('div');
    element.innerHTML = '<div data-block-id="text"><p>Text</p></div>';
    const add = vi.spyOn(element, 'addEventListener'),
        remove = vi.spyOn(element, 'removeEventListener'),
        disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect');
    const frames = new Map<number, FrameRequestCallback>();
    let identity = 0;
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = ++identity;
        frames.set(id, callback);
        return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.delete(id));
    vi.stubGlobal('ResizeObserver', undefined);
    const blocks = [{ type: 'Text', props: { id: 'text' } }],
        canvas = { current: element };
    const view = renderHook(() => useCanvasOverflow(canvas, blocks, true, 'full'));
    expect(add).toHaveBeenCalledWith('load', expect.any(Function), true);
    act(() => {
        for (const [id, callback] of frames) {
            frames.delete(id);
            callback(0);
        }
    });
    expect(frames.size).toBe(0);
    element.dispatchEvent(new Event('load'));
    expect(frames.size).toBe(1);
    view.unmount();
    expect(frames.size).toBe(0);
    expect(disconnect).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledWith('load', expect.any(Function), true);
});
