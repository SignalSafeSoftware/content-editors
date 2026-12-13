import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlideOverview } from '@signalsafe/slide-editor-react/SlideOverview';
import { SLIDE_DRAG_TYPE } from '@signalsafe/content-editor-react/ReorderHandle';
import type { Slide } from '../src/deck';
const first: Slide = { id: 'first', title: 'First', durationMs: 1000, transition: 'none' };
const createSlideDocument = () => ({ slides: [first] });

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});
function transfer(types: string[], source = 'source') {
    const values = new Map([[SLIDE_DRAG_TYPE, source]]);
    return {
        types,
        getData: (key: string) => values.get(key) ?? '',
        setData: (key: string, value: string) => values.set(key, value),
        effectAllowed: 'none',
        dropEffect: 'none',
    };
}
class Intersection implements IntersectionObserver {
    readonly scrollMargin = '0px';
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds = [0];
    observe = vi.fn<(target: Element) => void>();
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = (): IntersectionObserverEntry[] => [];
    constructor(private readonly callback: IntersectionObserverCallback) {
        intersections.push(this);
    }
    emit(visible: boolean) {
        const target = this.observe.mock.calls[0]?.[0];
        if (!target) throw new Error('No observed thumbnail');
        const rect = target.getBoundingClientRect();
        this.callback(
            [
                {
                    target,
                    isIntersecting: visible,
                    intersectionRatio: visible ? 1 : 0,
                    intersectionRect: rect,
                    boundingClientRect: rect,
                    rootBounds: null,
                    time: 0,
                },
            ],
            this,
        );
    }
}
class Resize implements ResizeObserver {
    observe = vi.fn<(target: Element) => void>();
    unobserve = vi.fn();
    disconnect = vi.fn();
    constructor(private readonly callback: ResizeObserverCallback) {
        resizes.push(this);
    }
    emit() {
        const target = this.observe.mock.calls[0]?.[0];
        if (!target) throw new Error('No resized thumbnail');
        this.callback(
            [
                {
                    target,
                    contentRect: target.getBoundingClientRect(),
                    borderBoxSize: [],
                    contentBoxSize: [],
                    devicePixelContentBoxSize: [],
                },
            ],
            this,
        );
    }
}
const intersections: Intersection[] = [],
    resizes: Resize[] = [];
it('defers thumbnails until visible, resizes the preview and releases observers when the overview unmounts', () => {
    intersections.length = 0;
    resizes.length = 0;
    vi.stubGlobal('IntersectionObserver', Intersection);
    vi.stubGlobal('ResizeObserver', Resize);
    const initial = createSlideDocument(),
        slide = initial.slides[0];
    if (!slide) throw new Error('Missing slide');
    const view = render(
        <SlideOverview
            slides={[slide]}
            renderThumbnail={slide => <article>{slide.title}</article>}
            selectedId={slide.id}
            editing={false}
            onSelect={vi.fn()}
            onReorder={vi.fn()}
        />,
    );
    const thumbnail = view.container.querySelector<HTMLElement>('.slide-thumbnail');
    if (!thumbnail) throw new Error('Missing thumbnail');
    expect(thumbnail).toHaveAttribute('inert');
    expect(view.container.querySelector('.slide-thumbnail-viewport')).not.toBeInTheDocument();
    const intersection = intersections[0],
        resize = resizes[0];
    if (!intersection || !resize) throw new Error('Missing observers');
    act(() => intersection.emit(false));
    expect(view.container.querySelector('.slide-thumbnail-viewport')).not.toBeInTheDocument();
    act(() => intersection.emit(true));
    expect(view.container.querySelector('.slide-thumbnail-viewport')).toHaveStyle({
        transform: `scale(${160 / 1024})`,
    });
    act(() => resize.emit());
    expect(view.container.querySelector('.slide-thumbnail-viewport')).toHaveStyle({
        transform: `scale(${160 / 1024})`,
    });
    vi.spyOn(thumbnail, 'clientWidth', 'get').mockReturnValue(320);
    act(() => resize.emit());
    expect(view.container.querySelector('.slide-thumbnail-viewport')).toHaveStyle({
        transform: 'scale(0.3125)',
    });
    view.unmount();
    expect(resize.disconnect).toHaveBeenCalledOnce();
    expect(intersection.disconnect).toHaveBeenCalledTimes(2);
});
it('selects and reorders overview slides through supported keyboard and drop actions', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    vi.stubGlobal('ResizeObserver', undefined);
    const initial = createSlideDocument(),
        first = initial.slides[0];
    if (!first) throw new Error('Missing slide');
    const second = { ...first, id: 'second', title: 'Second' };
    const select = vi.fn(),
        reorder = vi.fn();
    const view = render(
        <SlideOverview
            slides={[first, second]}
            renderThumbnail={slide => <article>{slide.title}</article>}
            selectedId={first.id}
            editing
            onSelect={select}
            onReorder={reorder}
        />,
    );
    const one = screen.getByRole('button', { name: 'Open slide 1: ' + first.title }),
        two = screen.getByRole('button', { name: 'Open slide 2: Second' });
    fireEvent.click(two);
    expect(select).toHaveBeenLastCalledWith(1);
    fireEvent.keyDown(one, { key: 'ArrowRight' });
    expect(two).toHaveFocus();
    fireEvent.keyDown(two, { key: 'ArrowUp' });
    expect(one).toHaveFocus();
    fireEvent.keyDown(one, { key: 'End' });
    expect(two).toHaveFocus();
    fireEvent.keyDown(two, { key: 'Home' });
    expect(one).toHaveFocus();
    const before = select.mock.calls.length;
    fireEvent.keyDown(one, { key: 'ArrowLeft' });
    fireEvent.keyDown(two, { key: 'ArrowDown' });
    fireEvent.keyDown(two, { key: 'Escape' });
    expect(select).toHaveBeenCalledTimes(before);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Reorder overview slide 1' }), {
        key: 'ArrowDown',
        altKey: true,
    });
    expect(reorder).toHaveBeenLastCalledWith(first.id, second.id, true);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Reorder overview slide 1' }), {
        key: 'ArrowUp',
        altKey: true,
    });
    const target = two.closest('.lesson-reorder-target');
    if (!target) throw new Error('Missing slide drop target');
    fireEvent.drop(target, { dataTransfer: transfer([SLIDE_DRAG_TYPE], first.id) });
    expect(reorder).toHaveBeenLastCalledWith(first.id, second.id, false);
    view.rerender(
        <SlideOverview
            slides={[first, second]}
            renderThumbnail={slide => <article>{slide.title}</article>}
            selectedId={first.id}
            editing={false}
            onSelect={select}
            onReorder={reorder}
        />,
    );
    const count = reorder.mock.calls.length;
    fireEvent.drop(target, { dataTransfer: transfer([SLIDE_DRAG_TYPE], first.id) });
    expect(reorder).toHaveBeenCalledTimes(count);
});
