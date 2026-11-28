import { EditorTemplateMenu } from '@signalsafe/content-editor-react/EditorTemplateMenu';
import type { EditorSiteTheme } from '@signalsafe/content-editor-react/EditorLayoutMenu';
import { EditorIssuesPanel } from '@signalsafe/content-editor-react/EditorIssuesPanel';
import { EditorSidebarLayout } from '@signalsafe/content-editor-react/EditorSidebarLayout';
import { useCanvasTheme } from '@signalsafe/content-editor-react/CanvasTheme';
import { EditorPreviewToggle } from '@signalsafe/content-editor-react/EditorPreviewToggle';
import { EditorCollectionAdd } from '@signalsafe/content-editor-react/EditorCollectionAdd';
import { isContentEditingTarget } from '@signalsafe/content-editor-react/contentEditingCommands';
import { EditorPanel } from '@signalsafe/content-editor-react/EditorPanel';
import { EditorCollectionRow } from '@signalsafe/content-editor-react/EditorCollectionRow';
import { CollectionRowActions } from '@signalsafe/content-editor-react/CollectionRowActions';
import { collectionEditingCommand, findOutlineElement } from '@signalsafe/content-editor-react/collectionNavigation';
import { validationIssueRows } from './validationIssueRows';
import { viewportId, type LessonViewport } from './ResponsiveViewport';
import { SlideOverview } from './SlideOverview';
import {
    CustomTemplateMenu,
    instantiateCustomTemplate,
    type CustomSlideTemplate,
} from './CustomTemplateMenu';
import { CopyComponentDialog } from './CopyComponentDialog';
import { copyComponentToSlide } from './reusableContent';
import { lessonQualityIssues } from './qualityIssues';
import { ReorderTarget } from '@signalsafe/content-editor-react/ReorderTarget';
import { CalloutTimeline } from './CalloutTimeline';
import { ReorderHandle, SLIDE_DRAG_TYPE } from '@signalsafe/content-editor-react/ReorderHandle';
import { AuthoringNumberField } from './authoringNumbers';
import type { $ZodIssue } from 'zod/v4/core';
import { slideFields, PuckPropertyField } from './puckFields';
import { authoringUuid } from '@signalsafe/content-editor-react/authoringUuid';
import { useEffect, useMemo, useState, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button, Form, ListGroup } from 'react-bootstrap';
import type {
    LessonSlideDocumentInput,
    LessonSlide,
    SlideTimelineEvent,
} from './contracts/types.gen';
import { PuckSlideEditor } from './PuckSlideEditor';
import { activeEvents, duplicateSlideContent } from './model';
const commandNames: SlideTimelineEvent['command'][] = ['navigate', 'cursor'];
import { TimelineNavigationFields } from './TimelineNavigationFields';
import { TimelineCursorFields } from './TimelineCursorFields';
import { SlideTimelineOverlay } from './SlideTimelineOverlay';
import { remapTimelineEvents, cursorTimingIssues } from './timelineCursor';
import { timelineEventForCommand } from './timelineAuthoring';
import { usePlayback } from './usePlayback';
import { LessonSimulatorPicker } from './LessonSimulatorPicker';
import { resolveSlideSimulator } from './LessonSimulatorLibrary';
import { SlideSimulator } from './SlideSimulator';
import { SlidePlaybackControls } from './SlidePlaybackControls';
import { SpeechControls } from './SpeechControls';
import { lessonNarrationWarnings, slideNarration } from './narration';
import { renderedNarrationText } from './narrationDom';
import { EditorActionIcon } from '@signalsafe/content-editor-react/EditorActionIcon';
import { zPuckSlideContentInput } from './contracts/zod.gen';
const normalizeContent = (value: unknown) => zPuckSlideContentInput.parse(value);
import { validateDeviceJson } from '@signalsafe/simulator-core/validateDeviceJson';
import { createSlideTemplate, SLIDE_TEMPLATES, type SlideTemplateId } from './slideTemplates';
import './lesson-slides.css';

function timelineCommandLabel(command: SlideTimelineEvent['command']): string {
    return command === 'navigate' ? 'Navigate simulator' : 'Move cursor';
}
function timelineCommandChoices(
    event: SlideTimelineEvent,
    slide: LessonSlide,
    data: LessonSlideDocumentInput['content'][string],
): ReadonlyMap<string, SlideTimelineEvent> {
    const choices = new Map<string, SlideTimelineEvent>();
    for (const command of commandNames) {
        const next = timelineEventForCommand(command, event, slide, data);
        if (next) choices.set(command, next);
    }
    return choices;
}
function publicationSlideId(
    issue: $ZodIssue,
    document: LessonSlideDocumentInput,
): string | undefined {
    if (issue.path[0] === 'content') return String(issue.path[1]);
    if (
        issue.path[0] === 'lesson' &&
        issue.path[1] === 'slides' &&
        typeof issue.path[2] === 'number'
    )
        return document.lesson.slides[issue.path[2]]?.id;
    return undefined;
}
function publicationLabel(issue: $ZodIssue, document: LessonSlideDocumentInput): string {
    if (issue.path[0] === 'content')
        return `Slide ${document.lesson.slides.findIndex((slide) => slide.id === issue.path[1]) + 1}`;
    if (issue.path[0] === 'lesson' && typeof issue.path[2] === 'number')
        return `Slide ${issue.path[2] + 1}`;
    return 'Lesson';
}
function publicationField(issue: $ZodIssue): string | undefined {
    switch (issue.path.at(-1)) {
        case 'hideAfterSeconds':
            return 'Hide at (seconds)';
        case 'showAfterSeconds':
            return 'Show at (seconds)';
        default:
            return undefined;
    }
}

function contentOverflowIssues(
    overflow: Readonly<{ slideId: string; ids: string[] }>,
    slide: LessonSlide,
    data: LessonSlideDocumentInput['content'][string],
) {
    if (overflow.slideId !== slide.id) return [];
    return overflow.ids.map((id) => ({
        slideId: slide.id,
        blockId: id,
        field:
            data.content.find((block) => block.props.id === id)?.type === 'Image'
                ? 'Image size'
                : 'Text',
        title: 'Content overflow',
        message:
            'This content extends outside its container at the current canvas width. Adjust its content or appearance.',
    }));
}

function editorPresentation(
    editing: boolean,
    preview: boolean,
    previewWidth: LessonViewport,
    overview: boolean,
) {
    return {
        lessonClass: editing ? 'lesson-slides content-editor-shell' : 'lesson-slides content-editor-shell lesson-slides-read-only',
        columnsClass: preview
            ? `lesson-slides-columns content-editor-columns lesson-preview-${previewWidth}`
            : 'lesson-slides-columns content-editor-columns',
        outlineTitle: overview ? 'Show outline' : 'Show slide thumbnails',
        outlineIcon: overview ? 'bi bi-list-ul' : 'bi bi-grid-3x2-gap',
    };
}

/** Host replacements retain the requested slide only while that indexed slide still exists. */
function effectiveSlideIndex(slides: readonly LessonSlide[], requestedIndex: number): number {
    return slides[requestedIndex] ? requestedIndex : 0;
}

export function LessonSlides({
    properties,
    controlsTarget,
    siteTheme,
    jsonEditor,
    document,
    onChange,
    readOnly = false,
    onPreviewChange,
    validationIssues = [],
}: Readonly<{
    properties?: ReactNode;
    controlsTarget?: HTMLElement | null;
    siteTheme?: EditorSiteTheme;
    jsonEditor?: ReactNode;
    document: LessonSlideDocumentInput;
    onChange?: (document: LessonSlideDocumentInput, label?: string, group?: string) => void;
    validationIssues?: readonly $ZodIssue[];
    readOnly?: boolean;
    onPreviewChange?: (preview: boolean) => void;
}>) {
    const [requestedIndex, setRequestedIndex] = useState(0);
    // Host updates may remove the selected slide. Every command uses the displayed fallback.
    const index = effectiveSlideIndex(document.lesson.slides, requestedIndex);
    const root = useRef<HTMLElement>(null);
    const focusSlide = useRef<string | undefined>(undefined);
    const [moveAnnouncement, setMoveAnnouncement] = useState('');
    const [addOpen, setAddOpen] = useState(false);
    const [preview, setPreview] = useState(false);
    const changePreview = (value: boolean) => { setPreview(value); onPreviewChange?.(value); };
    const preferences = useCanvasTheme();
    const [localPreviewWidth, setLocalPreviewWidth] = useState<LessonViewport>('full');
    const previewWidth = preferences ? viewportId(preferences.width) : localPreviewWidth;
    const [overview, setOverview] = useState(false);
    const [copyId, setCopyId] = useState('');
    const [overflow, setOverflow] = useState<{ slideId: string; ids: string[] }>({
        slideId: '',
        ids: [],
    });
    const [continuous, setContinuous] = useState(false);
    const editing = !readOnly && !preview;
    const [selection, setSelection] = useState(0);
    const collectionFocus = useRef<'row' | 'inspector' | 'child'>('row');
    const [issueTarget, setIssueTarget] = useState<{
        id: string;
        revision: number;
        field?: string;
    }>();
    const [expanded, setExpanded] = useState(true);
    const [inspector, setInspector] = useState<HTMLElement | null>(null);
    const [tree, setTree] = useState<HTMLElement | null>(null);
    useEffect(() => {
        if (!focusSlide.current) return;
        if (collectionFocus.current === 'row') {
            findOutlineElement(root.current, 'data-outline-collection', focusSlide.current)?.focus();
            focusSlide.current = undefined; return;
        }
        const target = collectionFocus.current;
        const frame = requestAnimationFrame(() => {
            if (target === 'inspector') inspector?.querySelector<HTMLElement>('input, textarea, select')?.focus();
            else {
                const child = tree?.querySelector<HTMLButtonElement>('[data-outline-block]');
                child?.click(); child?.focus();
            }
            focusSlide.current = undefined; collectionFocus.current = 'row';
        });
        return () => cancelAnimationFrame(frame);
    }, [document.lesson.slides, index, selection, inspector, tree]);
    const [narrationTarget, setNarrationTarget] = useState<HTMLElement | null>(null);
    const [eventsTarget, setEventsTarget] = useState<HTMLElement | null>(null);
    const eventsPanel = useRef<HTMLDetailsElement>(null);
    const [busy, setBusy] = useState(false);
    const [selectedEventId, setSelectedEventId] = useState('');
    const [cursorIssue, setCursorIssue] = useState('');
    const [volume, setVolume] = useState(1);
    const slide = document.lesson.slides[index];
    if (!slide) throw new Error('A lesson must contain a slide.');
    const playback = usePlayback(slide.durationMs, slide.id, busy, () => {
        // Playback starts only in continuous mode; every exit pauses before completion can run.
        if (index < document.lesson.slides.length - 1) setRequestedIndex(index + 1);
        else setContinuous(false);
    });
    const play = playback.play;
    useEffect(() => {
        if (continuous) play();
    }, [slide.id, continuous, play]);
    const data = document.content[slide.id];
    const effectiveSimulator = resolveSlideSimulator(document, slide.id);
    const device = effectiveSimulator.simulator;
    validateDeviceJson(device);
    if (!data) throw new Error('Missing slide content.');
    const narration = useMemo(() => slideNarration(slide, data), [slide, data]);
    const qualityIssues = useMemo(() => lessonQualityIssues(document), [document]);
    const overflowIssues = contentOverflowIssues(overflow, slide, data);
    const advisoryIssues = [...qualityIssues, ...overflowIssues];
    const narrationWarnings = useMemo(() => lessonNarrationWarnings(document), [document]);
    const updateSlides = (slides: LessonSlide[], content = document.content, label?: string, group?: string) => {
        onChange?.(
            {
                ...document,
                lesson: {
                    ...document.lesson,
                    slides,
                },
                content,
            },
            label, group,
        );
    };
    const replaceEvent = (event: SlideTimelineEvent) =>
        update({ events: slide.events.map((item) => (item.id === event.id ? event : item)) });
    const update = (patch: Partial<LessonSlide>) =>
        updateSlides(
            document.lesson.slides.map((item) =>
                item.id === slide.id ? { ...item, ...patch } : item,
            ),
        );
    const select = (position: number) => {
        setContinuous(false);
        playback.pause();
        playback.seek(0);
        setRequestedIndex(position);
        setExpanded(true);
        setSelection((value) => value + 1);
    };
    const openComponentPicker = () => {
        playback.pause();
        setExpanded(true);
        setAddOpen(true);
    };
    const add = () => {
        const id = authoringUuid();
        const next: LessonSlide = {
            id,
            title: `Slide ${document.lesson.slides.length + 1}`,
            body: '',
            note: '',
            durationMs: 16000,
            transition: 'fade',
            events: [],
        };
        updateSlides(
            [...document.lesson.slides, next],
            {
                ...document.content,
                [id]: normalizeContent({
                    content: [],
                    root: {
                        props: {
                            title: next.title,
                            simulator: { visible: false, size: 'medium', position: 'right' },
                        },
                    },
                }),
            },
            'Slide added',
        );
        select(document.lesson.slides.length);
    };
    const duplicate = (position = index) => {
        if (!editing || document.lesson.slides.length >= 100) return;
        const source = document.lesson.slides[position];
        const sourceData = document.content[source.id];
        if (!sourceData) return;
        const id = authoringUuid();
        const title = `${source.title.slice(0, 190)} (copy)`;
        const identities = new Map(sourceData.content.map((block) => [block.props.id, authoringUuid()]));
        const next = {
            ...source,
            id,
            title,
            events: remapTimelineEvents(source.events, identities, authoringUuid),
        };
        const slides = [...document.lesson.slides];
        slides.splice(position + 1, 0, next);
        updateSlides(
            slides,
            {
                ...document.content,
                [id]: duplicateSlideContent(sourceData, title, identities),
            },
            'Slide duplicated',
        );
        focusSlide.current = id;
        select(position + 1);
    };
    const addTemplate = (template: SlideTemplateId) => {
        const id = authoringUuid();
        const content = createSlideTemplate(template);
        updateSlides(
            [
                ...document.lesson.slides,
                {
                    id,
                    title: content.root.props.title,
                    body: '',
                    note: '',
                    durationMs: 16000,
                    transition: 'fade',
                    events: [],
                },
            ],
            { ...document.content, [id]: content },
            'Template added',
        );
        select(document.lesson.slides.length);
    };
    const remove = (position = index) => {
        if (!editing || document.lesson.slides.length <= 1) return;
        const source = document.lesson.slides[position];
        const content = { ...document.content };
        delete content[source.id];
        const slides = document.lesson.slides.filter(item => item.id !== source.id);
        updateSlides(slides, content, 'Slide deleted');
        const nextIndex = Math.min(position, slides.length - 1);
        focusSlide.current = slides[nextIndex]?.id;
        select(nextIndex);
    };
    const move = (offset: number, position = index) => {
        const target = position + offset;
        const source = document.lesson.slides[position];
        if (!editing || target < 0 || target >= document.lesson.slides.length) return;
        const slides = [...document.lesson.slides];
        slides.splice(position, 1); slides.splice(target, 0, source);
        updateSlides(slides, document.content, 'Slide moved');
        focusSlide.current = source.id;
        select(target);
    };
    const reorderSlide = (sourceId: string, targetId: string, after = false) => {
        const source = document.lesson.slides.find((item) => item.id === sourceId);
        if (!source || sourceId === targetId) return;
        const slides = document.lesson.slides.filter((item) => item !== source);
        const target = slides.findIndex((item) => item.id === targetId);
        // Targets come from a current outline row or a checked keyboard neighbor.
        slides.splice(target + (after ? 1 : 0), 0, source);
        updateSlides(slides, document.content, 'Slide moved');
        select(slides.findIndex((item) => item.id === slide.id));
        setMoveAnnouncement(
            `Slide order updated. ${source.title} is now slide ${slides.indexOf(source) + 1}.`,
        );
    };
    const insertCustom = (template: CustomSlideTemplate) => {
        // CustomTemplateMenu disables its sole insertion controls at the slide limit.
        const next = instantiateCustomTemplate(template);
        updateSlides(
            [...document.lesson.slides, next.slide],
            { ...document.content, [next.slide.id]: next.content },
            'Custom template added',
        );
        select(document.lesson.slides.length);
    };
    const copyToSlide = (targetId: string): string | undefined => {
        const result = copyComponentToSlide(document, slide, data, copyId, targetId);
        if (typeof result === 'string') return result;
        updateSlides(result.slides, result.content, 'Component copied to slide');
        select(result.index);
        setOverview(false);
        setIssueTarget((current) => ({
            id: result.copiedId,
            revision: (current?.revision ?? 0) + 1,
        }));
        setMoveAnnouncement('Component copied. The original is unchanged.');
        return undefined;
    };
    const eventsEditor = (
        <details className="editor-panel slide-events" ref={eventsPanel} open>
            <summary aria-label="Timeline events">
                Timeline events{' '}
                <span className="panel-header-actions">
                    <Button
                        type="button"
                        size="sm"
                        variant="link"
                        className="editor-icon-action"
                        aria-label="Add event"
                        title="Add event"
                        disabled={slide.events.length >= 30}
                        onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            // This button belongs to the mounted details; external callbacks run below.
                            const mountedPanel = eventsPanel.current as HTMLDetailsElement;
                            mountedPanel.open = true;
                            update({
                                events: [
                                    ...slide.events,
                                    {
                                        id: authoringUuid(),
                                        atMs: Math.round(playback.timeMs),
                                        command: 'navigate',
                                        destination: { app: 'home', screen: 'home' },
                                    },
                                ],
                            });
                        }}
                    >
                        <EditorActionIcon action="add" />
                    </Button>
                </span>
            </summary>
            <div className="editor-panel-fields">
                <ListGroup variant="flush">
                    {slide.events.map((event, position) => {
                        const choices = timelineCommandChoices(event, slide, data);
                        return (
                            <ListGroup.Item
                                key={event.id}
                                className="slide-event-fields"
                                data-event-id={event.id}
                                data-selected={selectedEventId === event.id}
                                onFocus={() => setSelectedEventId(event.id)}
                            >
                                <div>
                                    <AuthoringNumberField
                                        label={`Event ${position + 1} time`}
                                        path={[
                                            'lesson',
                                            'slides',
                                            index,
                                            'events',
                                            position,
                                            'atMs',
                                        ]}
                                        value={event.atMs / 1000}
                                        min={0}
                                        max={slide.durationMs / 1000}
                                        scale={1000}
                                        step={0.1}
                                        onChange={(time) =>
                                            update({
                                                events: slide.events.map((item) =>
                                                    item.id === event.id
                                                        ? { ...item, atMs: Math.round(time * 1000) }
                                                        : item,
                                                ),
                                            })
                                        }
                                    />
                                </div>
                                <Form.Label>
                                    Action
                                    <Form.Select
                                        aria-label={`Event ${position + 1} action`}
                                        value={event.command}
                                        onChange={(change) => {
                                            const next = choices.get(change.target.value);
                                            if (next) replaceEvent(next);
                                        }}
                                    >
                                        {commandNames.map((command) => (
                                            <option
                                                key={command}
                                                value={command}
                                                disabled={!choices.has(command)}
                                            >
                                                {timelineCommandLabel(command)}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Label>
                                <Button
                                    type="button"
                                    variant="link"
                                    className="text-danger p-0"
                                    aria-label={`Remove event ${position + 1}`}
                                    onClick={() =>
                                        update({
                                            events: slide.events.filter(
                                                (item) => item.id !== event.id,
                                            ),
                                        })
                                    }
                                >
                                    <EditorActionIcon action="delete" />
                                </Button>
                                {event.command === 'navigate' && (
                                    <div className="slide-timeline-options">
                                        <TimelineNavigationFields
                                            value={event.destination}
                                            device={device}
                                            content={effectiveSimulator.simulator_content}
                                            prefix={`Event ${position + 1}`}
                                            onChange={(destination) =>
                                                replaceEvent({ ...event, destination })
                                            }
                                        />
                                    </div>
                                )}
                                {event.command === 'cursor' && (
                                    <TimelineCursorFields
                                        event={event}
                                        data={data}
                                        device={device}
                                        content={effectiveSimulator.simulator_content}
                                        prefix={`Event ${position + 1}`}
                                        path={['lesson', 'slides', index, 'events', position]}
                                        durationMs={slide.durationMs}
                                        onChange={replaceEvent}
                                    />
                                )}
                            </ListGroup.Item>
                        );
                    })}
                </ListGroup>
                {cursorTimingIssues(slide).map((issue) => (
                    <p key={issue.eventId} className="text-danger small mt-2" role="alert">
                        {issue.message}
                    </p>
                ))}
                {cursorIssue && (
                    <output className="text-warning-emphasis small mt-2 d-block mb-3">
                        {cursorIssue}
                    </output>
                )}
            </div>
        </details>
    );
    const settings = (
        <div className="slide-settings">
            <PuckPropertyField<string>
                field={slideFields.transition}
                value={slide.transition}
                onChange={(value) => {
                    // PuckPropertyField emits only members of slideFields.transition.options.
                    update({ transition: value as LessonSlide['transition'] });
                }}
            />
            <AuthoringNumberField
                path={['lesson', 'slides', index, 'durationMs']}
                label={slideFields.durationSeconds.label}
                min={1}
                max={120}
                step={0.1}
                scale={1000}
                value={slide.durationMs / 1000}
                onChange={(value) => {
                    const durationMs = Math.max(1000, Math.min(120000, Math.round(value * 1000)));
                    update({
                        durationMs,
                        events: slide.events.map((item) => ({
                            ...item,
                            atMs: Math.min(item.atMs, durationMs),
                        })),
                    });
                }}
            />
        </div>
    );
    const presentation = editorPresentation(editing, preview, previewWidth, overview);
    const authoringTargets = editing ? { inspector, tree } : { inspector: null, tree: null };
    const [sidebarControlsTarget, setSidebarControlsTarget] = useState<HTMLSpanElement | null>(null);
    const workspaceTools = (
        <div className="lesson-workspace-tools d-flex flex-wrap align-items-center gap-2">
            <span ref={setSidebarControlsTarget} />
            <EditorPreviewToggle preview={preview} disabled={validationIssues.length > 0} onChange={next => {
                playback.pause(); setContinuous(false); changePreview(next);
            }} />
            {editing && (
                <EditorTemplateMenu items={SLIDE_TEMPLATES.map(template => ({id: template.id, label: template.label,
                    icon: <i className={`bi ${template.icon}`} />, disabled: document.lesson.slides.length >= 100, onSelect: () => addTemplate(template.id)}))}>
                    <CustomTemplateMenu slide={slide} content={data} full={document.lesson.slides.length >= 100} onInsert={insertCustom} />
                </EditorTemplateMenu>
            )}
        </div>
    );
    return (
        <section ref={root} className={presentation.lessonClass} data-preview={preview} aria-label="Lesson slides">
            {editing && copyId && (
                <CopyComponentDialog
                    slides={document.lesson.slides}
                    sourceId={slide.id}
                    onClose={() => setCopyId('')}
                    onCopy={copyToSlide}
                />
            )}
            {!readOnly &&
                (controlsTarget ? createPortal(workspaceTools, controlsTarget) : workspaceTools)}
            <EditorSidebarLayout className={presentation.columnsClass} showRight={editing && !preview} controlsTarget={sidebarControlsTarget} siteTheme={siteTheme}>
                <aside aria-label="Slides tree">
                    <output className="visually-hidden">{moveAnnouncement}</output>
                    <EditorPanel title="Slides" fields={false} className="slide-tree-panel" actions={<>                            {!readOnly && (
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    type="button"
                                    className="ms-auto me-2"
                                    aria-label="Slide overview"
                                    title={presentation.outlineTitle}
                                    aria-pressed={overview}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        setOverview(!overview);
                                    }}
                                >
                                    <i className={presentation.outlineIcon} aria-hidden="true" />
                                </Button>
                            )}
                            {editing && (
                                <EditorCollectionAdd label="Add slide" disabled={document.lesson.slides.length >= 100} onAdd={add} />
                            )}
                        </>}>
                        {overview ? (
                            <SlideOverview
                                slides={document.lesson.slides}
                                content={document.content}
                                selectedId={slide.id}
                                editing={editing}
                                onSelect={select}
                                onReorder={reorderSlide}
                            />
                        ) : (
                            <ListGroup
                                variant="flush"
                                className="slide-tree-list editor-tree-list"
                                role="region"
                                aria-label="Slides and content"
                                tabIndex={0}
                            >
                                {document.lesson.slides.map((item, position) => (
                                    <div key={item.id}>
                                        <ReorderTarget
                                            className="slide-tree-row"
                                            type={SLIDE_DRAG_TYPE}
                                            label={`slide ${position + 1}`}
                                            onMove={(source, after) => {
                                                if (editing) reorderSlide(source, item.id, after);
                                            }}
                                        >
                                            <EditorCollectionRow id={item.id} index={position}
                                                title={document.content[item.id]?.root.props.title || item.title} selected={position === index}
                                                current={position === index ? 'step' : undefined} expanded={editing ? position === index && expanded : undefined}
                                                toggleLabel={`${position === index && expanded ? 'Collapse' : 'Expand'} slide ${position + 1}`}
                                                onToggle={() => { if (position === index) setExpanded(value => !value); else select(position); }}
                                                onSelect={() => select(position)} onKeyDown={(event) => {
                                                    if (isContentEditingTarget(event.target)) return;
                                                    const command = collectionEditingCommand(event, position, document.lesson.slides.length);
                                                    if (!command || (!editing && command.kind !== 'select')) return;
                                                    event.preventDefault(); event.stopPropagation();
                                                    switch (command.kind) {
                                                        case 'select': { focusSlide.current = document.lesson.slides[command.index].id; select(command.index); break; }
                                                        case 'move': move(command.offset, position); break;
                                                        case 'duplicate': duplicate(position); break;
                                                        case 'delete': remove(position); break;
                                                        case 'collapse': focusSlide.current = item.id; select(position); setExpanded(false); break;
                                                        case 'expand': focusSlide.current = item.id; collectionFocus.current = position === index && expanded ? 'child' : 'row'; select(position); break;
                                                        case 'edit': focusSlide.current = item.id; collectionFocus.current = 'inspector'; select(position); break;
                                                    }
                                                }}
                                                handle={editing && <ReorderHandle
                                                    id={item.id}
                                                    label={`slide ${position + 1}`}
                                                    type={SLIDE_DRAG_TYPE}
                                                    onMove={(offset) => {
                                                        const target =
                                                            document.lesson.slides[
                                                                position + offset
                                                            ];
                                                        if (target)
                                                            reorderSlide(
                                                                item.id,
                                                                target.id,
                                                                offset === 1,
                                                            );
                                                    }}
                                                />} actions={editing && position === index && <CollectionRowActions className="slide-row-actions" index={index} count={document.lesson.slides.length} readOnly={!editing}
                                                    duplicateDisabled={document.lesson.slides.length >= 100} addDisabled={false}
                                                    labels={{ duplicate: 'Duplicate slide', up: 'Move up', down: 'Move down', add: 'Add element', delete: 'Remove slide' }}
                                                    titles={{ duplicate: 'Duplicate slide', up: 'Move up', down: 'Move down', add: 'Add element', delete: 'Remove slide' }}
                                                    onDuplicate={duplicate} onMove={move} onAdd={openComponentPicker} onDelete={remove} />} />
                                        </ReorderTarget>
                                        {position === index && expanded && editing && (
                                            <div
                                                className="slide-tree-children"
                                                ref={setTree}
                                                aria-label="Slide content"
                                            />
                                        )}
                                    </div>
                                ))}
                            </ListGroup>
                        )}
                    </EditorPanel>
                    {editing && (
                        <EditorIssuesPanel count={validationIssues.length + narrationWarnings.length + advisoryIssues.length}>
                            <ListGroup
                                variant="flush"
                                as="ul"
                                className="list-unstyled"
                                aria-live="polite"
                            >
                                {validationIssueRows(validationIssues).map(({ issue, key }) => (
                                    <li key={key}>
                                        <ListGroup.Item
                                            as="button"
                                            action
                                            type="button"
                                            variant="danger"
                                            onClick={() => {
                                                const slideId = publicationSlideId(issue, document);
                                                const targetSlide = document.lesson.slides.find(
                                                    (item) => item.id === slideId,
                                                );
                                                if (targetSlide) {
                                                    select(
                                                        document.lesson.slides.indexOf(targetSlide),
                                                    );
                                                    const blockIndex =
                                                        issue.path[2] === 'content' &&
                                                        typeof issue.path[3] === 'number'
                                                            ? issue.path[3]
                                                            : undefined;
                                                    const block =
                                                        blockIndex === undefined
                                                            ? undefined
                                                            : document.content[targetSlide.id]
                                                                  ?.content[blockIndex];
                                                    setIssueTarget((current) => ({
                                                        id:
                                                            block?.props.id ??
                                                            (issue.path.includes('events')
                                                                ? '__simulator__'
                                                                : ''),
                                                        revision: (current?.revision ?? 0) + 1,
                                                        field: publicationField(issue),
                                                    }));
                                                }
                                            }}
                                        >
                                            <strong className="d-block">
                                                {publicationLabel(issue, document)} · Publication
                                                error
                                            </strong>
                                            {issue.message}
                                        </ListGroup.Item>
                                    </li>
                                ))}
                                {advisoryIssues.map((issue) => (
                                    <li key={`${issue.slideId}:${issue.blockId}:${issue.title}`}>
                                        <ListGroup.Item
                                            as="button"
                                            action
                                            type="button"
                                            variant="warning"
                                            onClick={() => {
                                                const position = document.lesson.slides.findIndex(
                                                    (item) => item.id === issue.slideId,
                                                );
                                                // Owned quality/overflow producers stamp IDs from this document.
                                                setOverview(false);
                                                select(position);
                                                setIssueTarget((current) => ({
                                                    id: issue.blockId,
                                                    field: issue.field,
                                                    revision: (current?.revision ?? 0) + 1,
                                                }));
                                            }}
                                        >
                                            <strong className="d-block">
                                                Slide{' '}
                                                {document.lesson.slides.findIndex(
                                                    (item) => item.id === issue.slideId,
                                                ) + 1}{' '}
                                                · {issue.title}
                                            </strong>
                                            {issue.message}
                                        </ListGroup.Item>
                                    </li>
                                ))}
                                {narrationWarnings.map((warning) => (
                                    <li key={`${warning.slideId}:${warning.message}`}>
                                        <ListGroup.Item
                                            as="button"
                                            action
                                            type="button"
                                            variant="warning"
                                            onClick={() => select(warning.position)}
                                        >
                                            <strong className="d-block">
                                                Slide {warning.position + 1} · Narration timing
                                            </strong>
                                            {warning.message}
                                        </ListGroup.Item>
                                    </li>
                                ))}
                                {narrationWarnings.length === 0 &&
                                validationIssues.length === 0 &&
                                advisoryIssues.length === 0 ? (
                                    <ListGroup.Item as="li">
                                        <em className="text-muted">No issues</em>
                                    </ListGroup.Item>
                                ) : null}
                            </ListGroup>
                        </EditorIssuesPanel>
                    )}
                </aside>
                <div className="lesson-slide-center">
                    <PuckSlideEditor
                        playbackActive={playback.playing}
                        interactionResetKey={`${slide.id}:${playback.revision}`}
                        canNavigate={{
                            previous: index > 0,
                            next: index < document.lesson.slides.length - 1,
                        }}
                        onNavigate={(direction) =>
                            select(
                                Math.max(
                                    0,
                                    Math.min(
                                        document.lesson.slides.length - 1,
                                        index + (direction === 'next' ? 1 : -1),
                                    ),
                                ),
                            )
                        }
                        previewViewport={previewWidth}
                        onViewportChange={!readOnly && onChange ? setLocalPreviewWidth : undefined}
                        onCopyBlock={editing ? setCopyId : undefined}
                        onOverflowChange={(ids) =>
                            setOverflow((current) =>
                                current.slideId === slide.id &&
                                JSON.stringify(current.ids) === JSON.stringify(ids)
                                    ? current
                                    : { slideId: slide.id, ids },
                            )
                        }
                        addOpen={addOpen}
                        onCloseAdd={() => setAddOpen(false)}
                        data={data}
                        slideId={slide.id}
                        onChange={(next, label, group) => {
                            // The sole SlideAuthoringEditor producer calls only after validateSlideContent succeeds.
                            const validated = next as LessonSlideDocumentInput['content'][string];
                            const content = {
                                ...document.content,
                                [slide.id]: {
                                    ...validated,
                                    root: {
                                        props: {
                                            ...validated.root.props,
                                        },
                                    },
                                },
                            };
                            updateSlides(
                                document.lesson.slides.map((item) =>
                                    item.id === slide.id && validated.root.props.title.trim()
                                        ? { ...item, title: validated.root.props.title }
                                        : item,
                                ),
                                content,
                                label, group,
                            );
                        }}
                        properties={properties}
                        jsonEditor={jsonEditor}
                        editing={editing}
                        timeMs={playback.timeMs}
                        transition={slide.transition}
                        inspectorTarget={authoringTargets.inspector}
                        treeTarget={authoringTargets.tree}
                        settings={settings}
                        narrationSettingsRef={setNarrationTarget}
                        simulatorEventsRef={setEventsTarget}
                        simulatorSource={
                            <LessonSimulatorPicker
                                key={slide.id}
                                slideId={slide.id}
                                document={document}
                                onChange={(next, label) => onChange?.(next, label)}
                            />
                        }
                        slideSelectionKey={selection}
                        issueTarget={issueTarget}
                        timelineOverlay={
                            <SlideTimelineOverlay
                                key={slide.id}
                                events={slide.events}
                                timeMs={playback.timeMs}
                                data={data}
                                contextKey={JSON.stringify([
                                    slide.id,
                                    effectiveSimulator,
                                    playback.revision,
                                ])}
                                onIssue={editing ? setCursorIssue : undefined}
                            />
                        }
                        simulator={
                            <SlideSimulator
                                key={slide.id}
                                device={device}
                                content={effectiveSimulator.simulator_content ?? undefined}
                                events={activeEvents(slide, playback.timeMs).filter(
                                    (event) => event.command !== 'cursor',
                                )}
                                revision={playback.revision}
                                timeMs={playback.timeMs}
                                onInteract={playback.pause}
                            />
                        }
                    />
                    <SlidePlaybackControls
                        timeline={
                            editing &&
                            (slide.events.length > 0 ||
                                data.content.some((block) => block.type === 'Callout')) ? (
                                <CalloutTimeline
                                    events={slide.events}
                                    selectedEventId={selectedEventId}
                                    onSelectEvent={(id) => {
                                        setSelectedEventId(id);
                                        const position = slide.events.findIndex(
                                            (event) => event.id === id,
                                        );
                                        setIssueTarget((current) => ({
                                            id: '__simulator__',
                                            revision: (current?.revision ?? 0) + 1,
                                            field: `Event ${position + 1} time`,
                                        }));
                                        if (eventsPanel.current) eventsPanel.current.open = true;
                                    }}
                                    timeMs={playback.timeMs}
                                    onSeek={playback.seek}
                                    data={data}
                                    durationMs={slide.durationMs}
                                    onSelect={(id) =>
                                        setIssueTarget({
                                            id,
                                            revision: (issueTarget?.revision ?? 0) + 1,
                                        })
                                    }
                                    onChange={(next) =>
                                        onChange?.(
                                            {
                                                ...document,
                                                content: { ...document.content, [slide.id]: next },
                                            },
                                            'Callout timing changed',
                                        )
                                    }
                                />
                            ) : undefined
                        }
                        playDisabled={
                            editing &&
                            (validationIssues.length > 0 || cursorTimingIssues(slide).length > 0)
                        }
                        playback={{
                            ...playback,
                            play: () => {
                                if (!readOnly) changePreview(true);
                                if (continuous) playback.play();
                                else {
                                    setRequestedIndex(0);
                                    playback.seek(0);
                                    setContinuous(true);
                                }
                            },
                        }}
                        durationMs={slide.durationMs}
                        volume={volume}
                        onVolume={setVolume}
                    />
                </div>
                {editing && <aside className="content-editor-inspector" ref={setInspector} aria-label="Slide inspector" />}
            </EditorSidebarLayout>
            {eventsTarget && editing && createPortal(eventsEditor, eventsTarget)}
            <SpeechControls
                settings={document.narration}
                onSettingsChange={
                    !editing ? undefined : (narration) => onChange?.({ ...document, narration })
                }
                segments={narration}
                contextKey={`${slide.id}:${playback.revision}`}
                settingsTarget={narrationTarget}
                playing={playback.playing}
                timeMs={playback.timeMs}
                speed={playback.speed}
                volume={volume}
                onBusyChange={setBusy}
                onError={playback.pause}
                resolveText={renderedNarrationText}
            />
        </section>
    );
}
