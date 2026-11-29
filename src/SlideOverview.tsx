import { collectionKeyIndex } from '@signalsafe/content-editor-react/collectionNavigation';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Slide } from './deck';
import { ReorderHandle, SLIDE_DRAG_TYPE } from '@signalsafe/content-editor-react/ReorderHandle';
import { ReorderTarget } from '@signalsafe/content-editor-react/ReorderTarget';
import { observeSlideThumbnail } from './thumbnailObservers';

function SlideThumbnail({ children }: Readonly<{ children: ReactNode }>) {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(160);
    const [visible, setVisible] = useState(typeof IntersectionObserver === 'undefined');
    useEffect(() => observeSlideThumbnail(ref.current, setWidth, () => setVisible(true)), []);
    return (
        <div ref={ref} className="slide-thumbnail" data-slide-thumbnail aria-hidden="true">
            {visible && <div className="slide-thumbnail-viewport" style={{ width: 1024, height: 576, transform: `scale(${width / 1024})` }}>{children}</div>}
        </div>
    );
}
export function SlideOverview<S extends Slide>({
    slides,
    renderThumbnail,
    selectedId,
    editing,
    onSelect,
    onReorder,
}: Readonly<{
    slides: readonly S[];
    renderThumbnail: (slide: S) => ReactNode;
    selectedId: string;
    editing: boolean;
    onSelect: (index: number) => void;
    onReorder: (source: string, target: string, after?: boolean) => void;
}>) {
    return (
        <section className="slide-overview p-2" aria-label="Slide overview">
            {slides.map((slide, index) => (
                <ReorderTarget
                    key={slide.id}
                    type={SLIDE_DRAG_TYPE}
                    label={`slide ${index + 1}`}
                    className="slide-overview-item"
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
                            const next = collectionKeyIndex(event.key, index, slides.length, true);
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
                        <SlideThumbnail>{renderThumbnail(slide)}</SlideThumbnail>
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
        </section>
    );
}
