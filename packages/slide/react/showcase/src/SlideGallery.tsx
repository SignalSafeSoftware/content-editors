import { useMemo, useState } from 'react';
import { Container } from 'react-bootstrap';
import { ContentAuthoringWorkspace, type ContentCanvasRenderState, type ContentWorkspaceTab } from '@signalsafe/content-editor-react/ContentAuthoringWorkspace';
import { ContentCanvasRenderingProvider, ReadOnlyContentBlock } from '@signalsafe/content-editor-react/ContentCanvasRendering';
import { ContentInteractionProvider } from '@signalsafe/content-editor-react/ContentInteractionProvider';
import { EditorStatusBar } from '@signalsafe/content-editor-react/EditorStatusBar';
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
import { SlideIssuesPanel } from '@signalsafe/slide-editor-react/SlideIssuesPanel';
import { SlideWorkspace } from '@signalsafe/slide-editor-react/SlideWorkspace';
import { SlideCollectionPanel } from '@signalsafe/slide-editor-react/SlideCollectionPanel';
import { SlidePlaybackControls } from '@signalsafe/slide-editor-react/SlidePlaybackControls';
import { SpeechControls } from '@signalsafe/slide-editor-react/SpeechControls';
import { useSlideWorkspace } from '@signalsafe/slide-editor-react/useSlideWorkspace';
import { slideCommands } from '@signalsafe/slide-editor-react/slideCommands';
import { slideSchema } from '@signalsafe/slide-editor-react/deck';
import { CORE_TYPES, MAX_BLOCKS, MAX_SLIDES, createBlock, createDeck, createSample, duplicateContent, parseContent, policy, type GalleryContent, type GalleryDeck } from './model';

type Root = GalleryContent['root']['props'];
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
    const [activeTab, setActiveTab] = useState<ContentWorkspaceTab>('Canvas');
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
    function changeDeck(next: GalleryDeck, label: string, group?: string) {
        history.change({ ...history.value, deck: next }, label, group);
    }
    function changeContent(next: GalleryContent, label = 'Slide content edited', group?: string) {
        changeDeck({ ...deck, slides: deck.slides.map(item => item.id === slide.id ? { ...item, title: next.root.props.title } : item), content: { ...deck.content, [slide.id]: next } }, label, group);
    }
    const commands = slideCommands({ deck, workspace, canAdd: deck.slides.length < MAX_SLIDES, onChange: changeDeck, create: createSample,
        duplicate: (item, data) => ({ slide: { ...item, id: crypto.randomUUID(), title: `${item.title} (copy)` }, content: duplicateContent(data, `${item.title} (copy)`) }) });
    const segments = useMemo(() => content.content.flatMap(block => 'text' in block.props && typeof block.props.text === 'string' ? [{ id: block.props.id, atMs: 0, text: block.props.text }] : []), [content]);
    const sourceEditor = <JsonTextEditor readOnly ariaLabel="Slide content JSON" value={JSON.stringify(content, null, 2)} onChange={() => {}} />;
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
            <EditorHistoryControls canUndo={history.canUndo} canRedo={history.canRedo} disabled={preview} undo={() => { history.undo(); }} redo={() => { history.redo(); }} />
            <EditorWorkflowActions onReview={() => { changePreview(true); setStatus('Review the current sample presentation.'); }} onSave={() => { setSaved(history.value); setStatus('Sample draft saved in this tab.'); }}
                onCancel={() => { history.reset(saved); playback.pause(); setStatus('Restored the last saved sample.'); }} />
        </EditorCommandBar>
        <output className="visually-hidden" aria-live="polite">{status}</output>
        <SlideWorkspace workspace={workspace} label="Slide authoring workspace" readOnly={false} siteTheme={siteTheme} layoutCanvas authoring={{ playbackVisible: activeTab === 'Canvas' }} controlsTarget={controls} columnsClassName="lesson-slides-columns content-editor-columns"
            issues={<SlideIssuesPanel issues={[]} />}
            tools={<><EditorPreviewToggle preview={preview} onChange={changePreview} /><EditorTemplateMenu items={[{ id: 'sample-slide', label: 'Introduction slide', disabled: preview || deck.slides.length >= MAX_SLIDES, onSelect: commands.add }]} /></>}
            collection={<SlideCollectionPanel slides={deck.slides} workspace={workspace} readOnly={false} canAdd={deck.slides.length < MAX_SLIDES} renderThumbnail={item => <Canvas content={deck.content[item.id]} />} onAdd={commands.add} onDuplicate={commands.duplicate} onMove={commands.move} onRemove={commands.remove} onReorder={commands.reorder} onAddContent={workspace.openComponentPicker}>
                <div ref={setTree} aria-label="Slide content" />
            </SlideCollectionPanel>}>
            <ContentAuthoringWorkspace<Root, string> canvasMenu={false} onActiveTabChange={setActiveTab} data={content} slideId={slide.id} onChange={changeContent} editing={editing} addOpen={workspace.addOpen} onCloseAdd={() => workspace.setAddOpen(false)} inspectorTarget={inspector} treeTarget={tree} slideSelectionKey={selection}
                previewViewport={canvasTheme?.width === null || canvasTheme?.width === undefined ? 'full' : String(canvasTheme.width)} onViewportChange={value => canvasTheme?.setWidth(value === 'full' ? null : Number(value))}
                settings={timing} settingsTitle="Slide settings" settingsExtra={<section aria-label="Narration settings"><div ref={setNarrationTarget} /></section>} jsonEditor={sourceEditor}
                validate={value => { const result = parseContent(value); return result.success ? { success: true } : result; }} parse={parseContent} policy={policy} coreTypes={CORE_TYPES} createBlock={createBlock} paletteLabel="Slides" actions={[]} maxBlocks={MAX_BLOCKS} titleField={{ type: 'text', label: 'Slide name' }} viewport={viewport}
                renderCanvas={state => <Canvas content={state.data} editing timeMs={playback.timeMs} state={state} />}>
                <Canvas content={content} timeMs={playback.timeMs} />
            </ContentAuthoringWorkspace>
            <SlidePlaybackControls playback={{ ...playback, play: () => { changePreview(true); playback.play(); } }} durationMs={slide.durationMs} volume={volume} onVolume={setVolume} />
            <EditorStatusBar><nav aria-label="Project links" className="gallery-project-links d-flex flex-wrap gap-3">
                <a href="https://github.com/SignalSafeSoftware/slide-editor-react">Repository</a>
                <a href="https://github.com/SignalSafeSoftware/slide-editor-react/blob/main/docs/README.md">Documentation</a>
                <a href="https://www.npmjs.com/package/@signalsafe/slide-editor-react">npm</a>
            </nav></EditorStatusBar>
        </SlideWorkspace>
        <SpeechControls settings={narration} onSettingsChange={next => history.change({ ...history.value, narration: next }, 'Narration settings changed')} segments={segments} contextKey={`${slide.id}:${playback.revision}`} settingsTarget={narrationTarget} playing={playback.playing} timeMs={playback.timeMs} speed={playback.speed} volume={volume} onBusyChange={setBusy} onError={playback.pause} />
    </InspectorDraftProvider>;
}
