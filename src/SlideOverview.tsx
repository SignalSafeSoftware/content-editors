import { useEffect, useRef, useState } from 'react';
import type { LessonSlide, PuckSlideContentInput } from './contracts/types.gen';
import { LessonSlidePreview } from './PuckSlideEditor';
import { ReorderHandle, SLIDE_DRAG_TYPE } from './ReorderHandle';
import { ReorderTarget } from './ReorderTarget';

function SlideThumbnail({ content }: Readonly<{ content?: PuckSlideContentInput }>) {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(160);
    const [visible, setVisible] = useState(typeof IntersectionObserver === 'undefined');
    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        element.setAttribute('inert', '');
        const resize =
            typeof ResizeObserver === 'undefined'
                ? null
                : new ResizeObserver(() => setWidth(element.clientWidth || 160));
        resize?.observe(element);
        const intersection =
            typeof IntersectionObserver === 'undefined'
                ? null
                : new IntersectionObserver((entries) => {
                      if (entries.some((entry) => entry.isIntersecting)) {
                          setVisible(true);
                          intersection?.disconnect();
                      }
                  });
        intersection?.observe(element);
        return () => {
            resize?.disconnect();
            intersection?.disconnect();
        };
    }, []);
    return (
        <div ref={ref} className="lesson-thumbnail" data-slide-thumbnail aria-hidden="true">
            {visible && content && (
                <div
                    className="lesson-thumbnail-viewport lesson-slide"
                    style={{ width: 1024, height: 576, transform: `scale(${width / 1024})` }}
                >
                    <LessonSlidePreview
                        data={content}
                        simulator={
                            <div className="lesson-thumbnail-device">
                                <i className="bi bi-phone" /> Simulator
                            </div>
                        }
                    />
                </div>
            )}
        </div>
    );
}
export function SlideOverview({
    slides,
    content,
    selectedId,
    editing,
    onSelect,
    onReorder,
}: Readonly<{
    slides: readonly LessonSlide[];
    content: Record<string, PuckSlideContentInput>;
    selectedId: string;
    editing: boolean;
    onSelect: (index: number) => void;
    onReorder: (source: string, target: string, after?: boolean) => void;
}>) {
    return (
        <div className="lesson-slide-overview p-2" role="region" aria-label="Slide overview">
            {slides.map((slide, index) => (
                <ReorderTarget
                    key={slide.id}
                    type={SLIDE_DRAG_TYPE}
                    label={`slide ${index + 1}`}
                    className="lesson-overview-item"
                    onMove={(source, after) => {
                        if (editing) onReorder(source, slide.id, after);
                    }}
                >
                    <button
                        type="button"
                        className={`btn w-100 text-start p-1 ${selectedId === slide.id ? 'btn-outline-primary' : 'btn-outline-secondary'}`}
                        aria-label={`Open slide ${index + 1}: ${slide.title}`}
                        aria-current={selectedId === slide.id ? 'step' : undefined}
                        onClick={() => onSelect(index)}
                        onKeyDown={(event) => {
                            const next =
                                event.key === 'ArrowRight' || event.key === 'ArrowDown'
                                    ? index + 1
                                    : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
                                      ? index - 1
                                      : event.key === 'Home'
                                        ? 0
                                        : event.key === 'End'
                                          ? slides.length - 1
                                          : undefined;
                            if (next === undefined || !slides[next]) return;
                            event.preventDefault();
                            onSelect(next);
                            event.currentTarget
                                .closest('[aria-label="Slide overview"]')
                                ?.querySelectorAll<HTMLButtonElement>(
                                    '[data-slide-overview-select]'
                                )
                                .item(next)
                                ?.focus();
                        }}
                        data-slide-overview-select
                    >
                        <SlideThumbnail content={content[slide.id]} />
                        <span className="d-block text-truncate mt-1">
                            {index + 1}. {slide.title}
                        </span>
                        <small className="d-block text-body-secondary">
                            {slide.durationMs / 1000}s
                        </small>
                    </button>
                    {editing && (
                        <ReorderHandle
                            id={slide.id}
                            type={SLIDE_DRAG_TYPE}
                            label={`overview slide ${index + 1}`}
                            onMove={(offset) => {
                                const target = slides[index + offset];
                                if (target) onReorder(slide.id, target.id, offset === 1);
                            }}
                        />
                    )}
                </ReorderTarget>
            ))}
        </div>
    );
}
