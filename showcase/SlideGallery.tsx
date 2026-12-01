import { useMemo, useState } from 'react';
import { Container } from 'react-bootstrap';
import { ContentAuthoringWorkspace, type ContentCanvasRenderState } from '@signalsafe/content-editor-react/ContentAuthoringWorkspace';
import { ContentCanvasRenderingProvider, ReadOnlyContentBlock } from '@signalsafe/content-editor-react/ContentCanvasRendering';
import { ContentInteractionProvider } from '@signalsafe/content-editor-react/ContentInteractionProvider';
import { EditorCommandBar } from '@signalsafe/content-editor-react/EditorCommandBar';
import { EditorHistoryControls } from '@signalsafe/content-editor-react/EditorHistoryControls';
import { EditorPreviewToggle } from '@signalsafe/content-editor-react/EditorPreviewToggle';
import { EditorTemplateMenu } from '@signalsafe/content-editor-react/EditorTemplateMenu';
import { EditorWorkflowActions } from '@signalsafe/content-editor-react/EditorWorkflowActions';
import { PropertyField } from '@signalsafe/content-editor-react/PropertyField';
import { EditorViewportSelect, EDITOR_VIEWPORT_PRESETS } from '@signalsafe/content-editor-react/EditorViewportSelect';
import { useCanvasTheme } from '@signalsafe/content-editor-react/CanvasTheme';
import { InspectorDraftProvider } from '@signalsafe/content-editor-react/InspectorDrafts';
import type { EditorSiteTheme } from '@signalsafe/content-editor-react/EditorLayoutMenu';
import JsonTextEditor from '@signalsafe/content-editor-react/JsonTextEditor';
import { useContentHistory } from '@signalsafe/content-editor-react/useContentHistory';
import { SlideWorkspace } from '../src/SlideWorkspace';
import { SlideCollectionPanel } from '../src/SlideCollectionPanel';
import { SlidePlaybackControls } from '../src/SlidePlaybackControls';
import { SpeechControls } from '../src/SpeechControls';
import { useSlideWorkspace } from '../src/useSlideWorkspace';
import { slideCommands } from '../src/slideCommands';
import { slideSchema } from '../src/deck';
import { CORE_TYPES, MAX_BLOCKS, MAX_SLIDES, createBlock, createDeck, createSample, duplicateContent, parseContent, policy, type GalleryContent, type GalleryDeck } from './model';

type Root = GalleryContent['root']['props'];
type Source = Readonly<{ text: string; error: string }>;
type Presentation = Readonly<{ deck: GalleryDeck; narration: { enabled: boolean; voice: string } }>;
function Canvas({ content, editing = false, timeMs = 0, state }: Readonly<{
    content: GalleryContent;
    editing?: boolean;
    timeMs?: number;
    state?: ContentCanvasRenderState<Root>;
}>) {
    const container = content.root.props.container;
    return <ContentInteractionProvider authoring={editing} blocks={content.content} playbackActive={!editing}>
        <ContentCanvasRenderingProvider value={{ blocks: content.content, editing, timeMs, selectedId: state?.selectedId, inline: state?.inline }}>
            <Container fluid={container?.fluid ?? true} className={`p-${container?.padding ?? 3} bg-${container?.background ?? 'body'}`}>
                {content.content.map(block => <ReadOnlyContentBlock key={block.props.id} block={block} />)}
            </Container>
        </ContentCanvasRenderingProvider>
    </ContentInteractionProvider>;
}
const viewport = {
    defaultValue: 'full',
    width: (value: string) => value === 'full' ? undefined : Number(value),
    control: (value: string, onChange: (value: string) => void) => <EditorViewportSelect label="Canvas width" value={value} onChange={onChange} options={[{ id: 'full', label: 'Available' }, ...EDITOR_VIEWPORT_PRESETS.map(item => ({ id: String(item.width), label: item.label, width: item.width }))]} />,
};

/** A portable consumer composition: the owning packages supply every editing surface. */
export function SlideGallery({ siteTheme }: Readonly<{ siteTheme: EditorSiteTheme }>) {
    const canvasTheme = useCanvasTheme();
    const [initial] = useState<Presentation>(() => ({ deck: createDeck(), narration: { enabled: false, voice: '' } }));
    const history = useContentHistory<Presentation>(initial);
    const { deck, narration } = history.value;
    const workspace = useSlideWorkspace(deck.slides);
    const { index, playback, editing, preview, changePreview, tree, setTree, selection, inspector, setBusy, volume, setVolume } = workspace;
    const slide = deck.slides[index];
    const content = deck.content[slide.id];
    const [controls, setControls] = useState<HTMLSpanElement | null>(null);
    const [narrationTarget, setNarrationTarget] = useState<HTMLDivElement | null>(null);
    const [saved, setSaved] = useState(initial);
    const [status, setStatus] = useState('Synthetic sample. Changes stay in this browser tab.');
    const [sources, setSources] = useState<Record<string, Source | undefined>>({});
    const source = sources[slide.id];
    const invalidSource = Object.values(sources).some(value => Boolean(value?.error));
    function changeDeck(next: GalleryDeck, label: string) {
        history.change({ ...history.value, deck: next }, label);
        setSources(previous => Object.fromEntries(Object.entries(previous).filter(([id]) => next.slides.some(item => item.id === id))));
    }
    function changeContent(next: GalleryContent, label = 'Slide content edited', fromSource = false) {
        changeDeck({ ...deck, slides: deck.slides.map(item => item.id === slide.id ? { ...item, title: next.root.props.title } : item), content: { ...deck.content, [slide.id]: next } }, label);
        if (!fromSource) setSources(previous => previous[slide.id]?.error ? previous : { ...previous, [slide.id]: undefined });
    }
    const commands = slideCommands({ deck, workspace, canAdd: deck.slides.length < MAX_SLIDES, onChange: changeDeck, create: createSample,
        duplicate: (item, data) => ({ slide: { ...item, id: crypto.randomUUID(), title: `${item.title} (copy)` }, content: duplicateContent(data, `${item.title} (copy)`) }) });
    const segments = useMemo(() => content.content.flatMap(block => 'text' in block.props && typeof block.props.text === 'string' ? [{ id: block.props.id, atMs: 0, text: block.props.text }] : []), [content]);
    const sourceEditor = <div>
        {source?.error && <p role="alert" className="text-danger">{source.error}</p>}
        <JsonTextEditor ariaLabel="Slide content JSON" value={source?.text ?? JSON.stringify(content, null, 2)} invalid={Boolean(source?.error)} disabled={preview} onChange={text => {
            let error = '';
            try {
                const result = parseContent(JSON.parse(text));
                if (result.success) changeContent(result.data, 'Source edited', true);
                else error = result.message;
            } catch { error = 'Complete valid slide JSON. The unfinished text is retained.'; }
            setSources(previous => ({ ...previous, [slide.id]: { text, error } }));
        }} />
    </div>;
    const timing = <div className="slide-settings">
        <PropertyField<string> field={{ type: 'select', label: 'Transition', options: ['none', 'fade', 'slide', 'zoom'].map(value => ({ label: value, value })) }} value={slide.transition} onChange={transition => {
            const result = slideSchema.safeParse({ ...slide, transition });
            if (result.success) changeDeck({ ...deck, slides: deck.slides.map(item => item.id === slide.id ? result.data : item) }, 'Transition edited');
        }} />
        <label>Duration (seconds)<input aria-label="Duration (seconds)" className="form-control" type="number" min={1} max={120} step={0.1} value={slide.durationMs / 1000} onChange={event => {
            const seconds = event.currentTarget.valueAsNumber;
            if (Number.isFinite(seconds) && seconds >= 1 && seconds <= 120) changeDeck({ ...deck, slides: deck.slides.map(item => item.id === slide.id ? { ...item, durationMs: Math.round(seconds * 1000) } : item) }, 'Duration edited');
        }} /></label>
    </div>;
    return <InspectorDraftProvider>
        <EditorCommandBar title="Slide editor" label="Slide editor actions">
            <span ref={setControls} />
            <EditorHistoryControls canUndo={history.canUndo} canRedo={history.canRedo} disabled={preview} undo={() => { setSources({}); history.undo(); }} redo={() => { setSources({}); history.redo(); }} />
            <EditorWorkflowActions onReview={() => { changePreview(true); setStatus('Review the current sample presentation.'); }} reviewDisabled={invalidSource} onSave={() => { setSaved(history.value); setStatus('Sample draft saved in this tab.'); }} saveDisabled={invalidSource}
                onCancel={() => { history.reset(saved); setSources({}); playback.pause(); setStatus('Restored the last saved sample.'); }} />
        </EditorCommandBar>
        <output className="visually-hidden" aria-live="polite">{status}</output>
        <SlideWorkspace workspace={workspace} label="Slide authoring workspace" readOnly={false} siteTheme={siteTheme} controlsTarget={controls} columnsClassName="lesson-slides-columns content-editor-columns"
            tools={<><EditorPreviewToggle preview={preview} onChange={changePreview} /><EditorTemplateMenu items={[{ id: 'sample-slide', label: 'Introduction slide', disabled: preview || deck.slides.length >= MAX_SLIDES, onSelect: commands.add }]} /></>}
            collection={<SlideCollectionPanel slides={deck.slides} workspace={workspace} readOnly={false} canAdd={deck.slides.length < MAX_SLIDES} renderThumbnail={item => <Canvas content={deck.content[item.id]} />} onAdd={commands.add} onDuplicate={commands.duplicate} onMove={commands.move} onRemove={commands.remove} onReorder={commands.reorder} onAddContent={workspace.openComponentPicker}>
                <div ref={setTree} aria-label="Slide content" />
            </SlideCollectionPanel>}>
            <ContentAuthoringWorkspace<Root, string> data={content} slideId={slide.id} onChange={(next, label) => changeContent(next, label)} editing={editing} addOpen={workspace.addOpen} onCloseAdd={() => workspace.setAddOpen(false)} inspectorTarget={inspector} treeTarget={tree} slideSelectionKey={selection}
                previewViewport={canvasTheme?.width === null || canvasTheme?.width === undefined ? 'full' : String(canvasTheme.width)} onViewportChange={value => canvasTheme?.setWidth(value === 'full' ? null : Number(value))}
                settings={timing} settingsTitle="Slide settings" settingsExtra={<section aria-label="Narration settings"><div ref={setNarrationTarget} /></section>} jsonEditor={sourceEditor}
                validate={value => { const result = parseContent(value); return result.success ? { success: true } : result; }} parse={parseContent} policy={policy} coreTypes={CORE_TYPES} createBlock={createBlock} paletteLabel="Slides" actions={[]} maxBlocks={MAX_BLOCKS} titleField={{ type: 'text', label: 'Slide name' }} viewport={viewport}
                renderCanvas={state => <Canvas content={state.data} editing timeMs={playback.timeMs} state={state} />}>
                <Canvas content={content} timeMs={playback.timeMs} />
            </ContentAuthoringWorkspace>
            <SlidePlaybackControls playback={{ ...playback, play: () => { changePreview(true); playback.play(); } }} durationMs={slide.durationMs} volume={volume} onVolume={setVolume} />
        </SlideWorkspace>
        <SpeechControls settings={narration} onSettingsChange={next => history.change({ ...history.value, narration: next }, 'Narration settings changed')} segments={segments} contextKey={`${slide.id}:${playback.revision}`} settingsTarget={narrationTarget} playing={playback.playing} timeMs={playback.timeMs} speed={playback.speed} volume={volume} onBusyChange={setBusy} onError={playback.pause} />
    </InspectorDraftProvider>;
}
