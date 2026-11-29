import { useState, type ReactNode } from 'react';
import { EditorSidebarLayout } from '@signalsafe/content-editor-react/EditorSidebarLayout';
import { EditorPanel } from '@signalsafe/content-editor-react/EditorPanel';
import { Button } from 'react-bootstrap';
import { SlideOutline } from './SlideOutline';
import { SlidePlaybackControls } from './SlidePlaybackControls';
import { insertSlide, removeSlide, replaceSlides, reorderSlide, type Slide, type SlideDeck } from './deck';
import { usePlayback, type SlidePlaybackState } from './usePlayback';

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
    const [selectedId, setSelectedId] = useState(deck.slides[0]?.id);
    const [volume, setVolume] = useState(1);
    const slide = deck.slides.find(item => item.id === selectedId) ?? deck.slides[0];
    if (!slide) throw new Error('A presentation must contain a slide.');
    const playback = usePlayback(slide.durationMs, slide.id);
    const editing = !readOnly && !!onChange;
    const select = (index: number) => { playback.pause(); setSelectedId(deck.slides[index]?.id); };
    return <section className="slide-editor content-editor-shell" aria-label={label}>
        <EditorSidebarLayout showRight={false}>
            <aside><EditorPanel title="Slides" actions={editing && createSlide && <Button type="button" size="sm" onClick={() => {
                const next = createSlide(); onChange?.(insertSlide(deck, next.slide, next.content)); setSelectedId(next.slide.id);
            }}>Add slide</Button>}><SlideOutline slides={deck.slides} selectedId={slide.id} editing={!readOnly && !!onChange}
                expanded={false} actions={position => editing && <>
                    {duplicateSlide && <Button type="button" size="sm" aria-label={`Duplicate slide ${position + 1}`} onClick={() => {
                        const original = deck.slides[position]; const next = duplicateSlide(original, deck.content[original.id]);
                        onChange?.(insertSlide(deck, next.slide, next.content, position + 1)); setSelectedId(next.slide.id);
                    }}>Duplicate</Button>}
                    <Button type="button" size="sm" aria-label={`Remove slide ${position + 1}`} disabled={deck.slides.length === 1} onClick={() => onChange?.(removeSlide(deck, deck.slides[position].id))}>Remove</Button>
                </>} onSelect={select} onToggle={select} onReorder={(source, target, after) => onChange?.(reorderSlide(deck, source, target, after))} /></EditorPanel></aside>
            <div data-slide-deck-current>{renderSlide(slide, deck.content[slide.id], playback.timeMs, content => { if (editing) onChange?.(replaceSlides(deck, deck.slides, { ...deck.content, [slide.id]: content })); }, { ...playback, volume })}{children}
                <SlidePlaybackControls playback={playback} durationMs={slide.durationMs} volume={volume} onVolume={setVolume} />
            </div>
        </EditorSidebarLayout>
    </section>;
}
