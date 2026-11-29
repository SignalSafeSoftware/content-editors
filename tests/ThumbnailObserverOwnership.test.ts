import { afterEach, expect, it, vi } from 'vitest';
import { observeSlideThumbnail } from '@signalsafe/slide-editor-react/thumbnailObservers';
afterEach(() => vi.unstubAllGlobals());
it('creates no observers for an absent element and remains inert without optional browser observers', () => {
    const resize = vi.fn(),
        intersection = vi.fn(),
        width = vi.fn(),
        visible = vi.fn();
    vi.stubGlobal('ResizeObserver', resize);
    vi.stubGlobal('IntersectionObserver', intersection);
    expect(observeSlideThumbnail(null, width, visible)).toBeUndefined();
    expect(resize).not.toHaveBeenCalled();
    expect(intersection).not.toHaveBeenCalled();
    vi.stubGlobal('ResizeObserver', undefined);
    vi.stubGlobal('IntersectionObserver', undefined);
    const element = document.createElement('div'),
        release = observeSlideThumbnail(element, width, visible);
    expect(element).toHaveAttribute('inert');
    expect(width).not.toHaveBeenCalled();
    expect(visible).not.toHaveBeenCalled();
    release?.();
});
it('owns resize and intersection callbacks and disconnects in construction order after visibility and cleanup', () => {
    const order: string[] = [],
        element = document.createElement('div'),
        width = vi.fn(),
        visible = vi.fn();
    const resizeCallbacks: (() => void)[] = [],
        visibilityCallbacks: ((entries: readonly { isIntersecting: boolean }[]) => void)[] = [];
    vi.stubGlobal(
        'ResizeObserver',
        class {
            constructor(callback: () => void) {
                resizeCallbacks.push(callback);
                order.push('resize-created');
            }
            observe(target: Element) {
                expect(target).toBe(element);
                order.push('resize-observed');
            }
            disconnect() {
                order.push('resize-disconnected');
            }
        },
    );
    vi.stubGlobal(
        'IntersectionObserver',
        class {
            constructor(callback: (entries: readonly { isIntersecting: boolean }[]) => void) {
                visibilityCallbacks.push(callback);
                order.push('intersection-created');
            }
            observe(target: Element) {
                expect(target).toBe(element);
                order.push('intersection-observed');
            }
            disconnect() {
                order.push('intersection-disconnected');
            }
        },
    );
    const release = observeSlideThumbnail(element, width, visible),
        resize = resizeCallbacks[0],
        intersection = visibilityCallbacks[0];
    if (!release || !resize || !intersection) throw new Error('Missing observer owner');
    expect(order).toEqual([
        'resize-created',
        'resize-observed',
        'intersection-created',
        'intersection-observed',
    ]);
    resize();
    expect(width).toHaveBeenLastCalledWith(160);
    vi.spyOn(element, 'clientWidth', 'get').mockReturnValue(320);
    resize();
    expect(width).toHaveBeenLastCalledWith(320);
    intersection([]);
    intersection([{ isIntersecting: false }]);
    expect(visible).not.toHaveBeenCalled();
    intersection([{ isIntersecting: false }, { isIntersecting: true }]);
    expect(visible).toHaveBeenCalledOnce();
    expect(order.at(-1)).toBe('intersection-disconnected');
    release();
    expect(order.slice(-2)).toEqual(['resize-disconnected', 'intersection-disconnected']);
});
