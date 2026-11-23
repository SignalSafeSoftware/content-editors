import { useLayoutEffect, useRef, useState } from 'react';
import type {
    PuckSlideContentInput,
    SlideCursorAnchor,
    SlideTimelineEvent,
} from './contracts/types.gen';
import { resolveLessonSimulatorAnchor } from './LessonSimulatorAnchors';
import { componentAnchorReason, timelineCursorAt } from './timelineCursor';

interface Point {
    x: number;
    y: number;
}

/** Intersect with clipping ancestors inside the canvas, including the phone's viewport. */
export function visibleAnchorPoint(element: HTMLElement, canvas: HTMLElement): Point | undefined {
    if (element.closest('[hidden]')) return;
    const style = getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return;
    let { left, right, top, bottom } = element.getBoundingClientRect();
    for (
        let parent = element.parentElement;
        parent && parent !== canvas;
        parent = parent.parentElement
    ) {
        const computed = getComputedStyle(parent);
        if (computed.display === 'none' || computed.visibility === 'hidden' || parent.hidden)
            return;
        const bounds = parent.getBoundingClientRect();
        if (/(auto|scroll|hidden|clip)/.test(computed.overflowX)) {
            left = Math.max(left, bounds.left);
            right = Math.min(right, bounds.right);
        }
        if (/(auto|scroll|hidden|clip)/.test(computed.overflowY)) {
            top = Math.max(top, bounds.top);
            bottom = Math.min(bottom, bounds.bottom);
        }
    }
    if (right <= left || bottom <= top) return;
    const bounds = canvas.getBoundingClientRect();
    const scaleX = bounds.width / (canvas.offsetWidth || bounds.width);
    const scaleY = bounds.height / (canvas.offsetHeight || bounds.height);
    if (!scaleX || !scaleY) return;
    return {
        x: ((left + right) / 2 - bounds.left) / scaleX,
        y: ((top + bottom) / 2 - bounds.top) / scaleY,
    };
}

export function SlideTimelineOverlay({
    events,
    timeMs,
    data,
    contextKey,
    onIssue,
}: Readonly<{
    events: readonly SlideTimelineEvent[];
    timeMs: number;
    data: PuckSlideContentInput;
    contextKey: string;
    onIssue?: (message: string) => void;
}>) {
    const overlay = useRef<HTMLDivElement>(null);
    const [geometry, setGeometry] = useState<{ key: string; from: Point; to: Point }>();
    const [reducedMotion, setReducedMotion] = useState(
        () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    );
    const cursor = timelineCursorAt(events, timeMs);
    const event = cursor?.event;
    const key = JSON.stringify([contextKey, event?.id, event?.from, event?.to]);
    useLayoutEffect(() => {
        const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
        if (!media) return;
        const change = () => setReducedMotion(media.matches);
        media.addEventListener?.('change', change);
        return () => media.removeEventListener?.('change', change);
    }, []);
    useLayoutEffect(() => {
        const canvas = overlay.current?.parentElement;
        if (!canvas || !event) {
            setGeometry(undefined);
            onIssue?.('');
            return;
        }
        let frame = 0;
        let observed = new Set<HTMLElement>();
        const resolve = (anchor: SlideCursorAnchor): HTMLElement | undefined => {
            if (componentAnchorReason(anchor, data, timeMs)) return;
            if (anchor.kind === 'component') {
                const node = Array.from(
                    canvas.querySelectorAll<HTMLElement>('[data-block-id]')
                ).find((node) => node.dataset.blockId === anchor.componentId);
                const block = data.content.find((item) => item.props.id === anchor.componentId);
                return block?.type === 'Image'
                    ? (node?.querySelector<HTMLElement>('figure, img') ?? node)
                    : node;
            }
            const phone = Array.from(canvas.querySelectorAll<HTMLElement>('[data-block-id]')).find(
                (node) => node.dataset.blockId === '__simulator__'
            );
            return phone?.querySelector('[data-lesson-navigation-ready="true"]')
                ? resolveLessonSimulatorAnchor(phone, anchor)
                : undefined;
        };
        const measure = () => {
            const fromElement = resolve(event.from);
            const toElement = resolve(event.to);
            const nextObserved = new Set(
                [fromElement, toElement].filter(
                    (element): element is HTMLElement => element !== undefined
                )
            );
            for (const element of observed)
                if (!nextObserved.has(element)) resize?.unobserve(element);
            for (const element of nextObserved)
                if (!observed.has(element)) resize?.observe(element);
            observed = nextObserved;
            const from = fromElement && visibleAnchorPoint(fromElement, canvas);
            const to = toElement && visibleAnchorPoint(toElement, canvas);
            if (!from || !to) {
                setGeometry(undefined);
                onIssue?.(
                    componentAnchorReason(!from ? event.from : event.to, data, timeMs) ??
                        'The cursor target is not visible on the current simulator page. Choose a matching navigation event or visible target.'
                );
                return;
            }
            setGeometry((current) =>
                current?.key === key &&
                current.from.x === from.x &&
                current.from.y === from.y &&
                current.to.x === to.x &&
                current.to.y === to.y
                    ? current
                    : { key, from, to }
            );
            onIssue?.('');
        };
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(measure);
        };
        const resize =
            typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(schedule);
        resize?.observe(canvas);
        measure();
        const mutation = new MutationObserver((records) => {
            if (records.some((record) => !overlay.current?.contains(record.target))) measure();
        });
        mutation.observe(canvas, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [
                'hidden',
                'style',
                'class',
                'data-simulator-anchor',
                'data-simulator-record-id',
                'data-lesson-navigation-ready',
            ],
        });
        canvas.addEventListener('scroll', schedule, true);
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            resize?.disconnect();
            mutation.disconnect();
            canvas.removeEventListener('scroll', schedule, true);
            window.removeEventListener('resize', schedule);
        };
    }, [event, key, data, timeMs, onIssue]);
    const ready = geometry?.key === key && cursor ? geometry : undefined;
    const progress = reducedMotion ? 1 : (cursor?.progress ?? 0);
    const x = ready ? ready.from.x + (ready.to.x - ready.from.x) * progress : 0;
    const y = ready ? ready.from.y + (ready.to.y - ready.from.y) * progress : 0;
    return (
        <div className="lesson-demo-overlay" ref={overlay} aria-hidden="true">
            {ready && cursor && (
                <>
                    <div
                        className="lesson-demo-cursor"
                        data-event-id={cursor.event.id}
                        data-progress={cursor.progress}
                        style={{
                            left: x,
                            top: y,
                            color: cursor.event.color,
                            transform: `translate(-1px, -1px) rotate(${cursor.event.rotationDegrees}deg)`,
                        }}
                    >
                        <svg width="30" height="36" viewBox="0 0 30 36" focusable="false">
                            <path
                                d="M1 1 L1 27 L8 20 L13 32 L19 29 L13 17 L25 17 Z"
                                fill="currentColor"
                                stroke="white"
                                strokeWidth="1.5"
                            />
                        </svg>
                    </div>
                    {cursor.ringProgress !== undefined && (
                        <div
                            className="lesson-demo-click"
                            data-ring-progress={cursor.ringProgress}
                            style={{
                                left: x,
                                top: y,
                                width: reducedMotion ? 36 : 16 + cursor.ringProgress * 40,
                                height: reducedMotion ? 36 : 16 + cursor.ringProgress * 40,
                                color: cursor.event.color,
                                opacity: reducedMotion ? 1 : 1 - cursor.ringProgress,
                            }}
                        />
                    )}
                </>
            )}
        </div>
    );
}
