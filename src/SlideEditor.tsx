import { useCallback, type ReactNode } from 'react';
import { EditorSidebarLayout } from '@signalsafe/content-editor-react/EditorSidebarLayout';
import { EditorPanel } from '@signalsafe/content-editor-react/EditorPanel';
import { Button } from 'react-bootstrap';
import { SlideOutline } from './SlideOutline';
import { SlidePlaybackControls } from './SlidePlaybackControls';
import { insertSlide, removeSlide, replaceSlides, reorderSlide, type Slide, type SlideDeck } from './deck';
import type { SlidePlaybackState } from './usePlayback';
import { useSlideWorkspace } from './useSlideWorkspace';

/** Controlled slide shell. Domain inspectors, data providers and content renderers are slots. */
export function SlideEditor<S extends Slide, C>({ deck, onChange, renderSlide, readOnly = false, label = 'Slide editor', createSlide, duplicateSlide, children }: Readonly<{
    deck: SlideDeck<S, C>;
    onChange?: (deck: SlideDeck<S, C>) => void;
    renderSlide: (slide: S, content: C, timeMs: number, updateContent: (content: C) => void, playback: SlidePlaybackState) => ReactNode;
    createSlide?: () => { slide: S; content: C };
    duplicateSlide?: (slide: S, content: C) => { slide: S; content: C };
    readOnly?: boolean;
    label?: string;
    children?: ReactNode;
}>) {
    const workspace = useSlideWorkspace(deck.slides, readOnly, undefined, { selection: 'identity', advanceOnComplete: false });
    const { index, volume, setVolume, playback, select, setRequestedId } = workspace;
    const editing = !readOnly && !!onChange;
    const renderActions = useCallback((position: number) => editing && <>
                    {duplicateSlide && <Button type="button" size="sm" aria-label={`Duplicate slide ${position + 1}`} onClick={() => {
                        const original = deck.slides[position]; const next = duplicateSlide(original, deck.content[original.id]);
                        onChange?.(insertSlide(deck, next.slide, next.content, position + 1)); setRequestedId(next.slide.id);
                    }}>Duplicate</Button>}
                    <Button type="button" size="sm" aria-label={`Remove slide ${position + 1}`} disabled={deck.slides.length === 1} onClick={() => onChange?.(removeSlide(deck, deck.slides[position].id))}>Remove</Button>
                </>, [editing, duplicateSlide, deck, onChange, setRequestedId]);
    const slide = deck.slides[index];
    if (!slide) throw new Error('A presentation must contain a slide.');
    return <section className="slide-editor content-editor-shell" aria-label={label}>
        <EditorSidebarLayout showRight={false}>
            <aside><EditorPanel title="Slides" actions={editing && createSlide && <Button type="button" size="sm" onClick={() => {
                const next = createSlide(); onChange?.(insertSlide(deck, next.slide, next.content)); setRequestedId(next.slide.id);
            }}>Add slide</Button>}><SlideOutline slides={deck.slides} selectedId={slide.id} editing={!readOnly && !!onChange}
                expanded={false} actions={renderActions} onSelect={select} onToggle={select} onReorder={(source, target, after) => onChange?.(reorderSlide(deck, source, target, after))} /></EditorPanel></aside>
            <div data-slide-deck-current>{renderSlide(slide, deck.content[slide.id], playback.timeMs, content => { if (editing) onChange?.(replaceSlides(deck, deck.slides, { ...deck.content, [slide.id]: content })); }, { ...playback, volume })}{children}
                <SlidePlaybackControls playback={playback} durationMs={slide.durationMs} volume={volume} onVolume={setVolume} />
            </div>
        </EditorSidebarLayout>
    </section>;
}
