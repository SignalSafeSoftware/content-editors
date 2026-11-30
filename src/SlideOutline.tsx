import type { KeyboardEvent, ReactNode } from 'react';
import { ListGroup } from 'react-bootstrap';
import { EditorCollectionRow } from '@signalsafe/content-editor-react/EditorCollectionRow';
import { ReorderTarget } from '@signalsafe/content-editor-react/ReorderTarget';
import { ReorderHandle, SLIDE_DRAG_TYPE } from '@signalsafe/content-editor-react/ReorderHandle';
import type { Slide } from './deck';

/** Shared slide rows; hosts add their selected slide's content tree and domain actions. */
export function SlideOutline<S extends Slide>({ slides, selectedId, editing, expanded, title, onSelect, onToggle, onKeyDown, onReorder, actions, children }: Readonly<{
    slides: readonly S[];
    selectedId: string;
    editing: boolean;
    expanded: boolean;
    title?: (slide: S) => string;
    onSelect: (position: number) => void;
    onToggle: (position: number) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLElement>, position: number) => void;
    onReorder: (source: string, target: string, after?: boolean) => void;
    actions?: (position: number) => ReactNode;
    children?: ReactNode;
}>) {
    return <ListGroup data-content-collection-tree variant="flush" className="slide-tree-list editor-tree-list" role="region" aria-label="Slides and content" tabIndex={0}>
        {slides.map((slide, position) => <div key={slide.id}>
            <ReorderTarget className="slide-tree-row" type={SLIDE_DRAG_TYPE} label={`slide ${position + 1}`} onMove={(source, after) => { if (editing) onReorder(source, slide.id, after); }}>
                <EditorCollectionRow id={slide.id} index={position} title={title?.(slide) || slide.title}
                    selected={slide.id === selectedId} current={slide.id === selectedId ? 'step' : undefined}
                    expanded={editing ? slide.id === selectedId && expanded : undefined}
                    toggleLabel={`${slide.id === selectedId && expanded ? 'Collapse' : 'Expand'} slide ${position + 1}`}
                    onToggle={() => onToggle(position)} onSelect={() => onSelect(position)}
                    onKeyDown={event => onKeyDown?.(event, position)}
                    handle={editing && <ReorderHandle id={slide.id} label={`slide ${position + 1}`} type={SLIDE_DRAG_TYPE} onMove={offset => {
                        const target = slides[position + offset]; if (target) onReorder(slide.id, target.id, offset === 1);
                    }} />} actions={actions?.(position)} />
            </ReorderTarget>
            {slide.id === selectedId && expanded && editing && children}
        </div>)}
    </ListGroup>;
}
