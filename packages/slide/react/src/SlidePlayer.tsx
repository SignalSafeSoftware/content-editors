import { useState, type ReactNode } from 'react';
import { Button } from 'react-bootstrap';
import { replaceSlides, type Slide, type SlideDeck } from './deck';
import { usePlayback, type SlidePlaybackState } from './usePlayback';
import { SlidePlaybackControls } from './SlidePlaybackControls';
import { SlideInteractionProvider } from './SlideInteractions';

/** A read-only presentation over typed host content; completion policy stays with the host. */
export function SlidePlayer<S extends Slide, C>({
    deck, renderSlide, slideId, onSlideChange, onComplete, narrationBusy = false,
    label = 'Slide presentation',
}: Readonly<{
    deck: SlideDeck<S, C>;
    renderSlide: (slide: S, content: C, playback: SlidePlaybackState) => ReactNode;
    slideId?: string;
    onSlideChange?: (id: string) => void;
    onComplete?: (slide: S) => void;
    narrationBusy?: boolean;
    label?: string;
}>) {
    replaceSlides(deck, deck.slides);
    const [selected, setSelected] = useState(deck.slides[0].id);
    const [volume, setVolume] = useState(1);
    const requested = slideId ?? selected;
    const index = deck.slides.findIndex(slide => slide.id === requested);
    const position = Math.max(0, index);
    const slide = deck.slides[position];
    const playback = usePlayback(slide.durationMs, slide.id, narrationBusy, () => onComplete?.(slide));
    const navigate = (direction: 'previous' | 'next') => {
        const target = deck.slides[position + (direction === 'next' ? 1 : -1)];
        playback.pause();
        setSelected(target.id);
        onSlideChange?.(target.id);
    };
    const canNavigate = { previous: position > 0, next: position < deck.slides.length - 1 };
    return <section className="slide-editor content-editor-shell" aria-label={label}>
        <SlideInteractionProvider resetKey={slide.id} playbackActive={playback.playing}
            onNavigate={navigate} canNavigate={canNavigate}>
            <div data-slide-deck-current>{renderSlide(slide, deck.content[slide.id], { ...playback, volume })}</div>
        </SlideInteractionProvider>
        <nav aria-label="Slide navigation" className="d-flex justify-content-between gap-2 p-2">
            <Button type="button" disabled={!canNavigate.previous} onClick={() => navigate('previous')}>Previous slide</Button>
            <span aria-live="polite">{position + 1} / {deck.slides.length}</span>
            <Button type="button" disabled={!canNavigate.next} onClick={() => navigate('next')}>Next slide</Button>
        </nav>
        <SlidePlaybackControls playback={playback} durationMs={slide.durationMs} volume={volume} onVolume={setVolume} />
    </section>;
}
