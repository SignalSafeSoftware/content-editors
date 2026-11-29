import { useState } from 'react';
import { SlidePlayer } from '../src/SlidePlayer';
import { SlideEditor } from '../src/SlideEditor';
import type { Slide, SlideDeck } from '../src/deck';
import { CanvasThemeProvider } from '@signalsafe/content-editor-react/CanvasTheme';
import '@signalsafe/content-editor-react/styles.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/slide-editor.css';

/** Independent synthetic consumer: no lesson API, learning policy or simulator provider. */
export function App() {
    const [preview, setPreview] = useState(false);
    const [deck, change] = useState<SlideDeck<Slide, string>>({
        slides: [{ id: 'intro', title: 'Introduction', durationMs: 10000, transition: 'fade' }],
        content: { intro: 'A reusable slide presentation.' },
    });
    const create = () => ({ slide: { id: crypto.randomUUID(), title: `Slide ${deck.slides.length + 1}`, durationMs: 10000, transition: 'fade' as const }, content: '' });
    return <CanvasThemeProvider><main className="p-3"><h1>Slide editor</h1><nav aria-label="Project links" className="d-flex flex-wrap gap-3 mb-3"><a href="https://github.com/SignalSafeSoftware/slide-editor-react">GitHub</a><a href="https://github.com/SignalSafeSoftware/slide-editor-react/blob/main/docs/README.md">Documentation</a><a href="https://www.npmjs.com/package/@signalsafe/slide-editor-react">npm</a></nav><button type="button" className="btn btn-outline-secondary mb-2" onClick={() => setPreview(value => !value)}>{preview ? 'Back to editing' : 'Preview'}</button>
        {preview ? <SlidePlayer deck={deck} renderSlide={(slide, content) => <section className="p-3"><h2>{slide.title}</h2><p>{content}</p></section>} /> : <SlideEditor deck={deck} onChange={change} createSlide={create}
            duplicateSlide={(slide, content) => ({ slide: { ...slide, id: crypto.randomUUID(), title: `${slide.title} (copy)` }, content })}
            renderSlide={(slide, content, _time, update) => <section className="p-3"><h2>{slide.title}</h2><label>Slide content<textarea className="form-control" value={content} onChange={event => update(event.target.value)} /></label></section>} />}
    </main></CanvasThemeProvider>;
}
