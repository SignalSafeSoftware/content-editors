import { SlideInteractionProvider } from './SlideInteractions';
import { rowLayoutClassName, rowLayoutStyle, columnLayoutStyle, responsiveContainerClassName } from './responsiveLayout';
import { LayoutPropertyFields } from './LayoutPropertyFields';
import { slideAppearance, spacingStyles, headingAppearance } from './slideAppearance';
import { InteractiveSlideCanvas } from './PuckCanvasAdapter';
import type {
    PuckSlideData,
    SlideCanvasComponents as Components,
    SlideCanvasRootProps as SlideRootProps,
} from './slideCanvasTypes';
import { headingMarkdown } from './headingMarkdown';
import { ViewportSelect, viewportWidth, type LessonViewport } from './ResponsiveViewport';
import { focusIssueField } from './qualityIssues';
import { useCanvasOverflow } from './useCanvasOverflow';
import { EditorKeyboardHelp } from './EditorKeyboardHelp';
import { CanvasToolsContext, CanvasImage, ColumnResizeHandle } from './CanvasLayoutTools';
import { ReorderTarget } from './ReorderTarget';
import { InlineCanvasEditor } from './InlineCanvasEditor';
import { reorderScope, BLOCK_DRAG_TYPE } from './ReorderHandle';
import { AuthoringNumberField } from './authoringNumbers';
import {
    blockFamily,
    blockLabel,
    blockText,
    duplicateBlocks,
    reorderBlocks,
} from './authoringActions';
import { layoutParent as parentId, orderedSlideBlocks } from './layout';
import { canContainSlideBlock, validateSlideContent } from './slideDocument';
import { Button, Col, Container, Row, Form, Modal } from 'react-bootstrap';
import { BootstrapBlockRenderer } from './BootstrapBlockRenderer';
import { BootstrapInlineCanvasEditor } from './BootstrapInlineCanvasEditor';
import { BootstrapProperties } from './BootstrapProperties';
import {
    SLIDE_BLOCK_TYPES,
    bootstrapBlockGroups,
    bootstrapBlockDefinition,
    createBootstrapBlock,
    isBootstrapBlock,
    type BootstrapBlock,
    type BootstrapBlockType,
    type BootstrapPropertyValue,
} from './bootstrapRegistry';
import { authoringUuid } from './authoringUuid';
import { LessonImage, ImageFields, IMAGE_DEFAULT_PROPS } from './LessonImage';
import { LayoutPresets } from './LayoutPresets';
import { EditorActionIcon } from './EditorActionIcon';
import { LessonMarkdown } from './LessonMarkdown';
import { slideFields, markdownField, calloutTimingFields, PuckPropertyField } from './puckFields';
import { createPortal } from 'react-dom';
import { type Config, type Data, type PuckContext } from '@puckeditor/core';
import type { LessonSlide } from './contracts/types.gen';
import { TextSimulatorSlide } from './TextSimulatorSlide';
import {
    forwardRef,
    createContext,
    type HTMLAttributes,
    useContext,
    useState,
    useEffect,
    useId,
    useRef,
    useMemo,
    type KeyboardEvent,
    type ReactNode,
} from 'react';

import {
    zPuckSlideContentInput,
    zSlideSimulatorLayoutInput,
} from './contracts/zod.gen';
import type { SlideSimulatorLayoutInput as SlideSimulatorSettings } from './contracts/types.gen';
function canvasBlockId(node: Element): string | undefined {
    const block = node.closest<HTMLElement>('[data-block-id], [data-puck-component]');
    return block?.dataset.blockId ?? block?.dataset.puckComponent;
}
function componentLabel(block: SlideBlock): string {
    return isBootstrapBlock(block) ? bootstrapBlockDefinition(block.type).label : block.type;
}
function componentDepth(block: SlideBlock, blocks: readonly SlideBlock[]): number {
    const ancestors = new Set<string>();
    let parent = parentId(block);
    while (parent && !ancestors.has(parent)) {
        ancestors.add(parent);
        const owner = blocks.find((item) => item.props.id === parent);
        parent = owner ? parentId(owner) : undefined;
    }
    return ancestors.size;
}
const COMPONENT_ICONS = {
    Row: 'bi-view-stacked',
    Column: 'bi-layout-three-columns',
    Heading: 'bi-type-h1',
    Paragraph: 'bi-text-paragraph',
    Callout: 'bi-chat-square-text',
    Image: 'bi-image',
    Simulator: 'bi-phone',
} as const;
const EDITOR_TABS = ['Canvas', 'Lesson settings', 'Advanced'] as const;
type EditorTab = (typeof EDITOR_TABS)[number];
const DEFAULT_SIMULATOR_LAYOUT: SlideSimulatorSettings = {
    visible: true,
    size: 'medium',
    position: 'right',
};
const SimulatorLayout = createContext<SlideSimulatorSettings>(DEFAULT_SIMULATOR_LAYOUT);
function simulatorSettings(data: PuckSlideData): SlideSimulatorSettings {
    const result = zSlideSimulatorLayoutInput.safeParse(data.root.props?.simulator ?? {});
    return result.success ? result.data : DEFAULT_SIMULATOR_LAYOUT;
}

type SlideBlock =
    import('./contracts/types.gen').PuckSlideContentInput['content'][number];

const CanvasInlineContext = createContext<{
    id: string;
    change: (id: string, text: string) => void;
    close: () => void;
} | null>(null);
function CanvasText({
    id,
    text,
    type,
    children,
    headingLevel,
}: Readonly<{
    id: string;
    text: string;
    type: string;
    children: ReactNode;
    headingLevel?: number;
}>) {
    const inline = useContext(CanvasInlineContext);
    const layout = useContext(LayoutData);
    return inline?.id === id ? (
        <InlineCanvasEditor
            type={type}
            headingLevel={headingLevel}
            text={text}
            onChange={(next) => inline.change(id, next)}
            onClose={inline.close}
        />
    ) : layout?.editing && !text.trim() ? (
        <span className="lesson-empty-canvas-text">Add {type.toLowerCase()} text</span>
    ) : (
        children
    );
}

const LayoutData = createContext<{ data: PuckSlideData; timeMs: number; editing: boolean } | null>(
    null
);
const rowFields = {
    gap: { type: 'number', label: 'Spacing', min: 0, max: 5 },
    horizontalGap: { type: 'number', label: 'Horizontal gap', min: 0, max: 5 },
    verticalGap: { type: 'number', label: 'Vertical gap', min: 0, max: 5 },
    alignment: {
        type: 'select',
        label: 'Vertical alignment',
        options: ['start', 'center', 'end', 'stretch'].map((value) => ({ label: value, value })),
    },
} satisfies import('@puckeditor/core').Fields<Components['Row']>;
const columnFields = {
    smallWidth: { type: 'number', label: 'Small width (out of 12)', min: 1, max: 12 },
    mediumWidth: { type: 'number', label: 'Medium width (out of 12)', min: 1, max: 12 },
    largeWidth: { type: 'number', label: 'Large width (out of 12)', min: 1, max: 12 },
    extraLargeWidth: { type: 'number', label: 'Extra large width (out of 12)', min: 1, max: 12 },
    offset: { type: 'number', label: 'Column offset', min: 0, max: 11 },
    order: { type: 'number', label: 'Column order', min: 0, max: 5 },
    width: { type: 'number', label: 'Desktop width (out of 12)', min: 1, max: 12 },
    mobileWidth: { type: 'number', label: 'Mobile width (out of 12)', min: 1, max: 12 },
} satisfies import('@puckeditor/core').Fields<Omit<Components['Column'], 'parentId'>>;

const SimulatorSlot = createContext<ReactNode>(null);
function SlideRoot({
    children,
    container,
}: Readonly<{ id: string; children?: ReactNode; container?: SlideRootProps['container'] }>) {
    const simulator = useContext(SimulatorSlot);
    const layout = useContext(SimulatorLayout);
    return (
        <Container
            fluid={container?.fluid ?? true}
            className={`p-${container?.padding ?? 3} bg-${container?.background ?? 'transparent'} lesson-slide-container ${responsiveContainerClassName(container?.fluid ?? true)}`}
        >
            <div
                className={`simulator-placement-${layout.position} simulator-size-${layout.size}${layout.visible ? '' : ' simulator-omitted'}`}
            >
                <TextSimulatorSlide
                    simulator={
                        layout.visible ? <div data-block-id="__simulator__">{simulator}</div> : null
                    }
                >
                    {children}
                </TextSimulatorSlide>
            </div>
        </Container>
    );
}
type RootRenderer = NonNullable<Config<Components, SlideRootProps>['root']>['render'];
const renderSlideRoot: RootRenderer = (props) => <SlideRoot {...props}>{props.children}</SlideRoot>;
const renderInteractiveSlideRoot: RootRenderer = (props) => (
    <SlideRoot {...props}>
        <props.puck.renderDropZone
            zone="default-zone"
            allow={SLIDE_BLOCK_TYPES.filter((type) => canContainSlideBlock(undefined, type))}
        />
    </SlideRoot>
);

const SPACING_CLASSES = { compact: 'mb-2', normal: 'mb-3', relaxed: 'mb-4' } as const;
function textAppearance(props: Pick<Components['Paragraph'], 'alignment' | 'spacing'> & Partial<import('./contracts/types.gen').BootstrapProps>): string {
    return [
        slideAppearance(props),
        props.alignment ? `text-${props.alignment}` : '',
        props.spacing ? `lesson-text-spacing ${SPACING_CLASSES[props.spacing]}` : '',
    ]
        .filter(Boolean)
        .join(' ');
}

function TimedCallout({
    id,
    text,
    showAfterSeconds,
    hideAfterSeconds,
    alignment,
    spacing,
    variant,
    editing,
    selectedId,
    fallbackTimeMs,
    ...appearance
}: Readonly<
    Components['Callout'] & {
        id: string;
        editing: boolean;
        selectedId: string;
        fallbackTimeMs: number;
    }
>) {
    const timeMs = useContext(LayoutData)?.timeMs ?? fallbackTimeMs;
    return (
        <aside
            data-block-id={id}
            data-authoring-text-boundary={editing ? true : undefined}
            data-selected={editing && id === selectedId ? true : undefined}
            data-narration-segment="timed"
            data-narration-id={id}
            aria-label={appearance.ariaLabel ?? undefined}
            style={spacingStyles(appearance)}
            className={`${variant ? `alert alert-${variant}` : 'slide-callout'} ${textAppearance({ alignment, spacing })} ${slideAppearance(appearance)}`}
            hidden={
                !editing && (timeMs < showAfterSeconds * 1000 || timeMs >= hideAfterSeconds * 1000)
            }
        >
            <CanvasText id={id} text={text} type="Callout">
                <LessonMarkdown>{text}</LessonMarkdown>
            </CanvasText>
        </aside>
    );
}

type BootstrapSurfaceProps = HTMLAttributes<HTMLElement> & {
    block: BootstrapBlock;
    canvasDragRef?: PuckContext['dragRef'];
};
const BootstrapSurface = forwardRef<HTMLElement, BootstrapSurfaceProps>(function BootstrapSurface(
    { block, children, canvasDragRef, ...surfaceProps },
    ref
) {
    const inline = useContext(CanvasInlineContext);
    const editable =
        'format' in block.props && 'text' in block.props && inline?.id === block.props.id;
    return (
        <BootstrapBlockRenderer
            block={block}
            surfaceProps={surfaceProps}
            elementRef={(node) => {
                canvasDragRef?.(node);
                if (typeof ref === 'function') ref(node);
                else if (ref) ref.current = node;
            }}
        >
            {editable && 'text' in block.props && 'format' in block.props ? (
                <BootstrapInlineCanvasEditor
                    text={block.props.text}
                    format={block.props.format}
                    onChange={(text) => inline?.change(block.props.id, text)}
                    onClose={() => inline?.close()}
                />
            ) : (
                children
            )}
        </BootstrapBlockRenderer>
    );
});
function BootstrapCanvasBlock({ id, puck }: Readonly<{ id: string; puck: PuckContext }>) {
    const layout = useContext(LayoutData);
    const tools = useContext(CanvasToolsContext);
    const block = layout?.data.content.find((item) => item.props.id === id);
    if (!layout || !block || !isBootstrapBlock(block)) return <></>;
    const definition = bootstrapBlockDefinition(block.type);
    const appearance = {
        'data-block-id': id,
        'data-narration-segment': 'text' in block.props ? 'intro' : undefined,
        'data-selected': tools?.selectedId === id ? true : undefined,
    };
    if (layout.editing && definition.allowedChildren.length)
        return (
            <puck.renderDropZone
                zone="children"
                as={BootstrapSurface}
                block={block}
                canvasDragRef={puck.dragRef}
                allow={[...definition.allowedChildren]}
                {...appearance}
            />
        );
    if (!layout.editing) return <ReadOnlyBlock block={block} />;
    return <BootstrapSurface block={block} ref={puck.dragRef} {...appearance} />;
}

function configAt(
    timeMs: number,
    editing: boolean,
    interactive = false,
    selectedId = ''
): Config<Components, SlideRootProps> {
    return {
        root: {
            fields: slideFields,
            render: interactive ? renderInteractiveSlideRoot : renderSlideRoot,
        },
        components: {
            Group: { inline: true, render: BootstrapCanvasBlock },
            Ratio: { inline: true, render: BootstrapCanvasBlock },
            Accordion: { inline: true, render: BootstrapCanvasBlock },
            AccordionItem: { inline: true, render: BootstrapCanvasBlock },
            Tabs: { inline: true, render: BootstrapCanvasBlock },
            Tab: { inline: true, render: BootstrapCanvasBlock },
            Button: { inline: true, render: BootstrapCanvasBlock },
            ButtonGroup: { inline: true, render: BootstrapCanvasBlock },
            Reveal: { inline: true, render: BootstrapCanvasBlock },
            Tooltip: { inline: true, render: BootstrapCanvasBlock },
            Popover: { inline: true, render: BootstrapCanvasBlock },
            Carousel: { inline: true, render: BootstrapCanvasBlock },
            CarouselItem: { inline: true, render: BootstrapCanvasBlock },
            Progress: { inline: true, render: BootstrapCanvasBlock },
            Modal: { inline: true, render: BootstrapCanvasBlock },
            Offcanvas: { inline: true, render: BootstrapCanvasBlock },
            Dropdown: { inline: true, render: BootstrapCanvasBlock },
            DropdownItem: { inline: true, render: BootstrapCanvasBlock },
            Toast: { inline: true, render: BootstrapCanvasBlock },
            PracticeInput: { inline: true, render: BootstrapCanvasBlock },
            PracticeSelect: { inline: true, render: BootstrapCanvasBlock },
            PracticeCheck: { inline: true, render: BootstrapCanvasBlock },
            PracticeRange: { inline: true, render: BootstrapCanvasBlock },
            Breadcrumb: { inline: true, render: BootstrapCanvasBlock },
            BreadcrumbItem: { inline: true, render: BootstrapCanvasBlock },
            Video: { inline: true, render: BootstrapCanvasBlock },
            Audio: { inline: true, render: BootstrapCanvasBlock },
            Embed: { inline: true, render: BootstrapCanvasBlock },

            Stack: { inline: true, render: BootstrapCanvasBlock },
            Divider: { inline: true, render: BootstrapCanvasBlock },
            Alert: { inline: true, render: BootstrapCanvasBlock },
            ContentList: { inline: true, render: BootstrapCanvasBlock },
            ContentListItem: { inline: true, render: BootstrapCanvasBlock },
            DescriptionList: { inline: true, render: BootstrapCanvasBlock },
            DescriptionTerm: { inline: true, render: BootstrapCanvasBlock },
            DescriptionDetails: { inline: true, render: BootstrapCanvasBlock },
            Container: { inline: true, render: BootstrapCanvasBlock },
            Text: { inline: true, render: BootstrapCanvasBlock },
            Figure: { inline: true, render: BootstrapCanvasBlock },
            Blockquote: { inline: true, render: BootstrapCanvasBlock },
            Figcaption: { inline: true, render: BootstrapCanvasBlock },
            Cite: { inline: true, render: BootstrapCanvasBlock },
            Table: { inline: true, render: BootstrapCanvasBlock },
            TableHead: { inline: true, render: BootstrapCanvasBlock },
            TableBody: { inline: true, render: BootstrapCanvasBlock },
            TableFoot: { inline: true, render: BootstrapCanvasBlock },
            TableRow: { inline: true, render: BootstrapCanvasBlock },
            TableHeader: { inline: true, render: BootstrapCanvasBlock },
            TableCell: { inline: true, render: BootstrapCanvasBlock },
            TableCaption: { inline: true, render: BootstrapCanvasBlock },
            Indicator: { inline: true, render: BootstrapCanvasBlock },
            Badge: { inline: true, render: BootstrapCanvasBlock },
            ListGroup: { inline: true, render: BootstrapCanvasBlock },
            ListGroupItem: { inline: true, render: BootstrapCanvasBlock },
            Card: { inline: true, render: BootstrapCanvasBlock },
            CardHeader: { inline: true, render: BootstrapCanvasBlock },
            CardBody: { inline: true, render: BootstrapCanvasBlock },
            CardFooter: { inline: true, render: BootstrapCanvasBlock },
            CardTitle: { inline: true, render: BootstrapCanvasBlock },
            CardSubtitle: { inline: true, render: BootstrapCanvasBlock },
            CardText: { inline: true, render: BootstrapCanvasBlock },
            CardLink: { inline: true, render: BootstrapCanvasBlock },
            CardImage: { inline: true, render: BootstrapCanvasBlock },
            CardImageOverlay: { inline: true, render: BootstrapCanvasBlock },
            CardGroup: { inline: true, render: BootstrapCanvasBlock },
            Row: {
                fields: rowFields,
                defaultProps: { gap: 3, alignment: 'stretch' },
                render: ({ id, gap, alignment, puck, ...appearance }) =>
                    interactive ? (
                        <div
                            ref={puck.dragRef}
                            className="lesson-layout-row"
                            aria-label={appearance.ariaLabel ?? undefined}
                            data-block-id={id}
                            data-selected={editing && id === selectedId ? true : undefined}
                        >
                            <puck.renderDropZone
                                zone="children"
                                as={Row}
                                allow={['Column']}
                                style={{ ...spacingStyles(appearance), ...rowLayoutStyle({ ...appearance, gap, alignment }) }}
                                className={`${rowLayoutClassName({ ...appearance, alignment })} ${slideAppearance(appearance)}`}
                            />
                        </div>
                    ) : (
                        <ReadOnlyBlockById id={id} />
                    ),
            },
            Column: {
                inline: interactive,
                fields: { ...columnFields, parentId: { type: 'text', label: 'Row' } },
                defaultProps: { parentId: '', width: 6, mobileWidth: 12 },
                render: ({ id, width, mobileWidth, puck, ...appearance }) =>
                    interactive ? (
                        <Col
                            ref={puck.dragRef}
                            data-block-id={id}
                            data-selected={editing && id === selectedId ? true : undefined}
                            aria-label={appearance.ariaLabel ?? undefined}
                            className={`lesson-layout-column ${slideAppearance(appearance)}`}
                            style={{ ...spacingStyles(appearance), ...columnLayoutStyle({ ...appearance, mobileWidth, width }) }}
                        >
                            <puck.renderDropZone
                                zone="children"
                                allow={SLIDE_BLOCK_TYPES.filter((type) =>
                                    canContainSlideBlock('Column', type)
                                )}
                            />
                            <ColumnResizeHandle id={id} />
                        </Col>
                    ) : (
                        <ReadOnlyBlockById id={id} />
                    ),
            },
            Heading: {
                fields: { text: markdownField },
                defaultProps: { text: 'Slide heading' },
                render: ({ id, text, level, alignment, spacing, ...appearance }) => (
                    <div
                        data-block-id={id}
                        data-selected={editing && id === selectedId ? true : undefined}
                        data-narration-segment="intro"
                        aria-label={appearance.ariaLabel ?? undefined}
                        style={spacingStyles(appearance)}
                        className={`${textAppearance({ alignment, spacing })} ${slideAppearance(appearance)}`}
                    >
                        <CanvasText
                            id={id}
                            text={text}
                            type="Heading"
                            headingLevel={level ?? undefined}
                        >
                            <LessonMarkdown components={headingMarkdown(level, headingAppearance(appearance))}>
                                {text}
                            </LessonMarkdown>
                        </CanvasText>
                    </div>
                ),
            },
            Paragraph: {
                fields: { text: markdownField },
                defaultProps: { text: 'Add lesson content here.' },
                render: ({ id, text, alignment, spacing, ...appearance }) => (
                    <div
                        data-block-id={id}
                        data-selected={editing && id === selectedId ? true : undefined}
                        aria-label={appearance.ariaLabel ?? undefined}
                        style={spacingStyles(appearance)}
                        className={`slide-paragraph ${textAppearance({ alignment, spacing })} ${slideAppearance(appearance)}`}
                        data-authoring-text-boundary={editing ? true : undefined}
                        data-narration-segment="intro"
                    >
                        <CanvasText id={id} text={text} type="Paragraph">
                            <LessonMarkdown>{text}</LessonMarkdown>
                        </CanvasText>
                    </div>
                ),
            },
            Image: {
                fields: {
                    src: { type: 'text', label: 'Image URL' },
                    alt: { type: 'text', label: 'Alt text' },
                    caption: { type: 'text', label: 'Caption' },
                    size: {
                        type: 'select',
                        options: ['small', 'medium', 'large', 'full'].map((value) => ({
                            label: value,
                            value,
                        })),
                    },
                    alignment: {
                        type: 'select',
                        options: ['start', 'center', 'end'].map((value) => ({
                            label: value,
                            value,
                        })),
                    },
                },
                defaultProps: IMAGE_DEFAULT_PROPS,
                render: ({ id, ...props }) => (
                    <div
                        data-block-id={id}
                        data-selected={editing && id === selectedId ? true : undefined}
                    >
                        {interactive ? (
                            <CanvasImage id={id} {...props} />
                        ) : (
                            <LessonImage key={props.src} {...props} />
                        )}
                    </div>
                ),
            },
            Callout: {
                fields: {
                    text: markdownField,
                    ...calloutTimingFields,
                },
                defaultProps: {
                    text: 'Timed content',
                    showAfterSeconds: 6,
                    hideAfterSeconds: 13,
                },
                render: (props) => (
                    <TimedCallout
                        {...props}
                        editing={editing}
                        selectedId={selectedId}
                        fallbackTimeMs={timeMs}
                    />
                ),
            },
        },
    };
}

function ReadOnlyBlockById({ id }: Readonly<{ id: string }>) {
    const layout = useContext(LayoutData);
    const block = layout?.data.content.find((item) => item.props.id === id);
    return block ? <ReadOnlyBlock block={block} /> : null;
}
function ReadOnlyBlock({ block }: Readonly<{ block: SlideBlock }>) {
    const layout = useContext(LayoutData);
    const descendants =
        layout?.data.content.filter((item) => parentId(item) === block.props.id) ?? [];
    const children = descendants.map((item) => <ReadOnlyBlock key={item.props.id} block={item} />);
    if (isBootstrapBlock(block))
        return (
            <BootstrapSurface
                block={block}
                data-block-id={block.props.id}
                data-narration-segment={'text' in block.props ? 'intro' : undefined}
            >
                {bootstrapBlockDefinition(block.type).allowedChildren.length ? children : undefined}
            </BootstrapSurface>
        );
    switch (block.type) {
        case 'Row':
            return (
                <Row
                    data-block-id={block.props.id}
                    aria-label={block.props.ariaLabel ?? undefined}
                    style={{ ...spacingStyles(block.props), ...rowLayoutStyle(block.props) }}
                    className={`${rowLayoutClassName(block.props)} ${slideAppearance(block.props)}`}
                >
                    {children}
                </Row>
            );
        case 'Column':
            return (
                <Col
                    data-block-id={block.props.id}
                    aria-label={block.props.ariaLabel ?? undefined}
                    className={`lesson-layout-column ${slideAppearance(block.props)}`}
                    style={{ ...spacingStyles(block.props), ...columnLayoutStyle(block.props) }}
                >
                    {children}
                </Col>
            );
        case 'Heading':
            return (
                <div
                    data-block-id={block.props.id}
                    data-narration-segment="intro"
                    aria-label={block.props.ariaLabel ?? undefined}
                    style={spacingStyles(block.props)}
                    className={textAppearance(block.props)}
                >
                    <LessonMarkdown components={headingMarkdown(block.props.level ?? undefined, headingAppearance(block.props))}>
                        {block.props.text}
                    </LessonMarkdown>
                </div>
            );
        case 'Paragraph':
            return (
                <div
                    data-block-id={block.props.id}
                    data-narration-segment="intro"
                    aria-label={block.props.ariaLabel ?? undefined}
                    style={spacingStyles(block.props)}
                    className={`slide-paragraph ${textAppearance(block.props)}`}
                >
                    <LessonMarkdown>{block.props.text}</LessonMarkdown>
                </div>
            );
        case 'Image':
            return (
                <div data-block-id={block.props.id}>
                    <LessonImage {...block.props} />
                </div>
            );
        case 'Callout':
            return (
                <TimedCallout
                    {...block.props}
                    editing={false}
                    selectedId=""
                    fallbackTimeMs={layout?.timeMs ?? 0}
                />
            );
    }
}

/** Shared first-frame/learner rendering, without mounting an editor or a live device session. */
export function LessonSlidePreview({
    data,
    timeMs = 0,
    simulator,
    resetKey,
    playbackActive,
    onNavigate,
    canNavigate,
}: Readonly<{ data: PuckSlideData; timeMs?: number; simulator?: ReactNode; resetKey?: string | number; playbackActive?: boolean; onNavigate?: (direction: 'next' | 'previous') => void; canNavigate?: { next: boolean; previous: boolean } }>) {
    return (
        <SimulatorLayout.Provider value={simulatorSettings(data)}>
            <SimulatorSlot.Provider value={simulator}>
                <SlideInteractionProvider playbackActive={playbackActive} resetKey={resetKey} blocks={data.content} onNavigate={onNavigate} canNavigate={canNavigate}>
                <LayoutData.Provider value={{ data, timeMs, editing: false }}>
                    <SlideRoot id="root" container={data.root.props?.container}>
                        {data.content
                            .filter((block) => !parentId(block))
                            .map((block) => (
                                <ReadOnlyBlock key={block.props.id} block={block} />
                            ))}
                    </SlideRoot>
                </LayoutData.Provider>
                </SlideInteractionProvider>
            </SimulatorSlot.Provider>
        </SimulatorLayout.Provider>
    );
}

export function PuckSlideEditor({
    properties,
    jsonEditor,
    addOpen,
    onCloseAdd,
    data,
    slideId,
    onChange,
    editing,
    timeMs,
    transition,
    simulator,
    inspectorTarget,
    treeTarget,
    settings,
    narrationSettingsRef,
    slideSelectionKey,
    issueTarget,
    previewViewport,
    onCopyBlock,
    onOverflowChange,
    simulatorEventsRef,
    simulatorSource,
    timelineOverlay,
    interactionResetKey,
    playbackActive,
    onNavigate,
    canNavigate,
}: Readonly<{
    interactionResetKey?: string | number;
    playbackActive?: boolean;
    onNavigate?: (direction: 'next' | 'previous') => void;
    canNavigate?: { next: boolean; previous: boolean };
    properties?: ReactNode;
    jsonEditor?: ReactNode;
    addOpen: boolean;
    onCloseAdd: () => void;
    simulatorEventsRef: (element: HTMLDivElement | null) => void;
    simulatorSource?: ReactNode;
    timelineOverlay?: ReactNode;
    slideSelectionKey: number;
    issueTarget?: { id: string; revision: number; field?: string };
    previewViewport?: LessonViewport;
    onCopyBlock?: (id: string) => void;
    onOverflowChange?: (ids: string[]) => void;
    narrationSettingsRef: (element: HTMLDivElement | null) => void;
    settings: ReactNode;
    inspectorTarget: HTMLElement | null;
    treeTarget: HTMLElement | null;
    slideId: string;
    data: Data<Components, SlideRootProps>;
    onChange: (data: Data<Components, SlideRootProps>, label?: string) => void;
    editing: boolean;
    timeMs: number;
    transition: LessonSlide['transition'];
    simulator: ReactNode;
}>) {
    return (
        <SimulatorLayout.Provider value={simulatorSettings(data)}>
            <SimulatorSlot.Provider value={simulator}>
                <SlideAuthoringEditor
                    addOpen={addOpen}
                    onCloseAdd={onCloseAdd}
                    properties={properties}
                    jsonEditor={jsonEditor}
                    data={data}
                    slideId={slideId}
                    onChange={onChange}
                    inspectorTarget={inspectorTarget}
                    treeTarget={treeTarget}
                    transition={transition}
                    settings={settings}
                    narrationSettingsRef={narrationSettingsRef}
                    slideSelectionKey={slideSelectionKey}
                    issueTarget={issueTarget}
                    previewViewport={previewViewport}
                    onCopyBlock={onCopyBlock}
                    onOverflowChange={onOverflowChange}
                    simulatorEventsRef={simulatorEventsRef}
                    simulatorSource={simulatorSource}
                    timelineOverlay={timelineOverlay}
                    editing={editing}
                >
                    <LessonSlidePreview data={data} timeMs={timeMs} simulator={simulator} resetKey={interactionResetKey} playbackActive={playbackActive} onNavigate={onNavigate} canNavigate={canNavigate} />
                </SlideAuthoringEditor>
            </SimulatorSlot.Provider>
        </SimulatorLayout.Provider>
    );
}

function SlideAuthoringEditor({
    properties,
    jsonEditor,
    addOpen,
    onCloseAdd,
    data,
    slideId,
    onChange: onDocumentChange,
    children,
    inspectorTarget,
    treeTarget,
    transition,
    settings,
    editing,
    narrationSettingsRef,
    slideSelectionKey,
    issueTarget,
    previewViewport,
    onCopyBlock,
    onOverflowChange,
    simulatorEventsRef,
    simulatorSource,
    timelineOverlay,
}: Readonly<{
    properties?: ReactNode;
    jsonEditor?: ReactNode;
    addOpen: boolean;
    onCloseAdd: () => void;
    simulatorEventsRef: (element: HTMLDivElement | null) => void;
    simulatorSource?: ReactNode;
    timelineOverlay?: ReactNode;
    slideSelectionKey: number;
    issueTarget?: { id: string; revision: number; field?: string };
    previewViewport?: LessonViewport;
    onCopyBlock?: (id: string) => void;
    onOverflowChange?: (ids: string[]) => void;
    narrationSettingsRef: (element: HTMLDivElement | null) => void;
    settings: ReactNode;
    editing: boolean;
    inspectorTarget: HTMLElement | null;
    treeTarget: HTMLElement | null;
    transition: LessonSlide['transition'];
    slideId: string;
    data: PuckSlideData;
    onChange: (data: PuckSlideData, label?: string) => void;
    children: ReactNode;
}>) {
    const [tab, setTab] = useState<EditorTab>('Canvas');
    const canvas = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (
            editing ||
            tab !== 'Canvas' ||
            transition === 'none' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )
            return;
        const animation = canvas.current?.animate?.(
            transition === 'slide'
                ? [
                      { opacity: 0, transform: 'translateX(25px)' },
                      { opacity: 1, transform: 'translateX(0)' },
                  ]
                : transition === 'zoom'
                  ? [
                        { opacity: 0, transform: 'scale(.96)' },
                        { opacity: 1, transform: 'scale(1)' },
                    ]
                  : [{ opacity: 0 }, { opacity: 1 }],
            { duration: 400, easing: 'ease-out' }
        );
        return () => animation?.cancel();
    }, [slideId, transition, editing, tab]);

    const tabId = useId();
    const addTitleId = useId();
    useEffect(() => {
        if (!editing) setTab('Canvas');
    }, [editing]);
    const [selectedId, setSelectedId] = useState('');
    const canvasConfig = useMemo(() => configAt(0, true, true, selectedId), [selectedId]);
    const [inlineId, setInlineId] = useState('');
    const [collapsedBlocks, setCollapsedBlocks] = useState<ReadonlySet<string>>(new Set());
    const orderedBlocks = orderedSlideBlocks(data.content);
    const visibleBlocks = orderedBlocks.filter((block) => {
        let parent = parentId(block);
        const visited = new Set<string>();
        while (parent && !visited.has(parent)) {
            if (collapsedBlocks.has(parent)) return false;
            visited.add(parent);
            const owner = data.content.find((candidate) => candidate.props.id === parent);
            parent = owner ? parentId(owner) : undefined;
        }
        return true;
    });
    const toggleBranch = (id: string) => {
        setCollapsedBlocks((previous) => {
            const next = new Set(previous);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };
    const [moveAnnouncement, setMoveAnnouncement] = useState('');
    const pendingFocus = useRef<{ id: string; target: 'outline' | 'tools' | 'inspector' } | null>(
        null
    );
    const [focusRevision, setFocusRevision] = useState(0);
    const requestFocus = (id: string, target: 'outline' | 'tools' | 'inspector') => {
        pendingFocus.current = { id, target };
        setFocusRevision((value) => value + 1);
    };

    useEffect(() => {
        if (!pendingFocus.current) return;
        // Puck projects newly selected/inserted content in its own effect. Focus after
        // that projection has mounted, rather than falling back to the slide button.
        const frame = requestAnimationFrame(() => {
            const pending = pendingFocus.current;
            if (!pending) return;
            const target =
                pending.target === 'inspector'
                    ? inspectorTarget?.querySelector<HTMLElement>(
                          'input, textarea, select, [contenteditable="true"]'
                      )
                    : pending.target === 'tools'
                      ? Array.from(
                            canvas.current?.querySelectorAll<HTMLElement>('[data-block-id]') ?? []
                        )
                            .find((node) => node.dataset.blockId === pending.id)
                            ?.querySelector<HTMLElement>('button, input, select')
                      : Array.from(
                            treeTarget?.querySelectorAll<HTMLElement>('[data-outline-block]') ?? []
                        ).find((node) => node.dataset.outlineBlock === pending.id);
            const fallback =
                canvas.current?.parentElement?.querySelector<HTMLButtonElement>(
                    '.selection-path button'
                );
            (target ?? fallback)?.focus();
            pendingFocus.current = null;
        });
        return () => cancelAnimationFrame(frame);
    }, [data, selectedId, inlineId, treeTarget, inspectorTarget, focusRevision]);

    const closeInline = () => {
        requestFocus(inlineId, 'outline');
        setInlineId('');
    };

    useEffect(() => {
        if (!editing || tab !== 'Canvas') setInlineId('');
    }, [editing, tab]);
    const startInline = (id: string) => {
        const block = data.content.find((item) => item.props.id === id);
        if (!block || !('text' in block.props)) return;
        setSelectedId(id);
        setInlineId(isBootstrapBlock(block) && !('format' in block.props) ? '' : id);
        setTab('Canvas');
    };
    const moveBlock = (source: string, target: string, after = false) => {
        const content = reorderBlocks(orderedSlideBlocks(data.content), source, target, after);
        if (JSON.stringify(content) === JSON.stringify(data.content)) return;
        if (!onChange({ ...data, content }, 'Component moved')) return;
        setMoveAnnouncement('Component order updated.');
    };
    const moveBlockBy = (id: string, offset: -1 | 1) => {
        const source = data.content.find((block) => block.props.id === id);
        if (!source) return;
        const siblings = data.content.filter((block) => parentId(block) === parentId(source));
        const target = siblings[siblings.indexOf(source) + offset];
        if (target) moveBlock(id, target.props.id, offset === 1);
    };
    const [canvasWidth, setCanvasWidth] = useState<LessonViewport>('full');
    useCanvasOverflow(
        canvas,
        data.content,
        editing && tab === 'Canvas',
        canvasWidth,
        onOverflowChange
    );
    useEffect(() => {
        setSelectedId('');
        setInlineId('');
    }, [slideSelectionKey]);
    const selectBlock = (id: string) => {
        if (inlineId && !id) return;
        if (inlineId && id !== inlineId) setInlineId('');
        setSelectedId(id);
        setTab('Canvas');
    };
    useEffect(() => {
        if (issueTarget) {
            setInlineId(issueTarget.field === 'Text' ? issueTarget.id : '');
            setSelectedId(issueTarget.id);
            setTab('Canvas');
        }
    }, [issueTarget]);
    useEffect(() => {
        if (!issueTarget || selectedId !== issueTarget.id || !inspectorTarget) return;
        const focus = () => {
            if (issueTarget.field === 'Text') {
                canvas.current
                    ?.querySelector<HTMLElement>(
                        '.lesson-inline-editor textarea, .lesson-inline-editor [contenteditable="true"]'
                    )
                    ?.focus();
                return;
            }
            inspectorTarget.querySelectorAll<HTMLDetailsElement>('details').forEach((panel) => {
                panel.open = true;
            });
            focusIssueField(inspectorTarget, issueTarget.field)?.focus();
        };
        focus();
        const frame = requestAnimationFrame(focus);
        return () => cancelAnimationFrame(frame);
    }, [issueTarget, selectedId, inspectorTarget]);

    const focusBlock = (id: string) => {
        requestFocus(id, 'outline');
        selectBlock(id);
    };
    const deleteBlock = (id: string) => {
        const ordered = orderedSlideBlocks(data.content);
        const removed = new Set(blockFamily(data.content, id).map((block) => block.props.id));
        const remaining = ordered.filter((block) => !removed.has(block.props.id));
        const next =
            remaining[
                Math.min(
                    ordered.findIndex((block) => block.props.id === id),
                    remaining.length - 1
                )
            ];
        onChange(
            { ...data, content: data.content.filter((block) => !removed.has(block.props.id)).map((block) => {
                if ((block.type === 'Button' || block.type === 'DropdownItem') && block.props.targetId && removed.has(block.props.targetId)) {
                    return {...block, props: {...block.props, action: 'none' as const, targetId: undefined, targetKey: undefined}};
                }
                if ((block.type === 'Accordion' || block.type === 'Tabs' || block.type === 'Carousel') && block.props.defaultActiveKey && !data.content.some((child) => !removed.has(child.props.id) && parentId(child) === block.props.id && 'eventKey' in child.props && child.props.eventKey === block.props.defaultActiveKey)) {
                    return {...block, props: {...block.props, defaultActiveKey: ''}};
                }
                return block;
            }) },
            'Component deleted'
        );
        focusBlock(next?.props.id ?? '');
        setMoveAnnouncement('Component deleted. Undo is available.');
    };
    const duplicateBlock = (id: string) => {
        const family = blockFamily(data.content, id);
        if (!family.length || data.content.length + family.length > 100) return;
        const copies = duplicateBlocks(family);
        const sourceIndex = family.findIndex((block) => block.props.id === id);
        const first = copies[sourceIndex];
        const content = [...data.content];
        content.splice(
            content.findIndex((block) => block.props.id === id) + family.length,
            0,
            ...copies
        );
        if (!onChange({ ...data, content }, 'Component duplicated')) return;
        if (first) focusBlock(first.props.id);
        setMoveAnnouncement('Component duplicated.');
    };
    const selectionKey = (event: KeyboardEvent<HTMLElement>, id: string) => {
        if (event.altKey) {
            if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault();
                moveBlockBy(id, event.key === 'ArrowUp' ? -1 : 1);
            }
            return;
        }
        const ordered = visibleBlocks;
        const block = ordered.find((item) => item.props.id === id);
        if (!block) return;
        const hasChildren = data.content.some((child) => parentId(child) === id);
        if (event.key === 'ArrowLeft' && hasChildren && !collapsedBlocks.has(id)) {
            event.preventDefault();
            toggleBranch(id);
            return;
        }
        if (event.key === 'ArrowRight' && hasChildren) {
            event.preventDefault();
            if (collapsedBlocks.has(id)) toggleBranch(id);
            else {
                const child = ordered.find((candidate) => parentId(candidate) === id);
                if (child) focusBlock(child.props.id);
            }
            return;
        }
        const index = ordered.indexOf(block);
        const next =
            event.key === 'ArrowDown'
                ? ordered[index + 1]
                : event.key === 'ArrowUp'
                  ? ordered[index - 1]
                  : event.key === 'Home'
                    ? ordered[0]
                    : event.key === 'End'
                      ? ordered.at(-1)
                      : undefined;
        if (next) {
            event.preventDefault();
            event.stopPropagation();
            focusBlock(next.props.id);
        } else if (event.key === 'ArrowLeft' || event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            focusBlock(parentId(block) ?? '');
        } else if (event.key === 'Enter' || event.key === 'F2' || event.key === 'ArrowRight') {
            event.preventDefault();
            event.stopPropagation();
            if ('text' in block.props) startInline(id);
            else {
                selectBlock(id);
                requestFocus(id, block.type === 'Image' ? 'tools' : 'inspector');
            }
        } else if (event.key === 'Delete' || event.key === 'Backspace') {
            event.preventDefault();
            event.stopPropagation();
            deleteBlock(id);
        } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'd') {
            event.preventDefault();
            event.stopPropagation();
            duplicateBlock(id);
        }
    };
    const [json, setJson] = useState('');
    const [error, setError] = useState('');
    const onChange = (next: PuckSlideData, label?: string) => {
        const validation = validateSlideContent(next);
        if (!validation.success) {
            setError(validation.error.issues[0]?.message ?? 'Invalid component relationship.');
            return false;
        }
        setError('');
        onDocumentChange(next, label);
        return true;
    };

    const deviceSettings = simulatorSettings(data);
    const updateSimulator = (patch: Partial<SlideSimulatorSettings>) =>
        onChange({
            ...data,
            root: {
                ...data.root,
                props: {
                    ...data.root.props,
                    simulator: { ...deviceSettings, ...patch },
                },
            },
        });
    const selected =
        selectedId === '__simulator__'
            ? undefined
            : data.content.find((block) => block.props.id === selectedId);
    const selectionPath = selected ? [selected] : [];
    let containerId = selected ? parentId(selected) : undefined;
    while (containerId) {
        const container = data.content.find((block) => block.props.id === containerId);
        if (!container || selectionPath.includes(container)) break;
        selectionPath.unshift(container);
        containerId = parentId(container);
    }
    const updateSelectedProperty = (name: string, value: BootstrapPropertyValue) => {
        const result = zPuckSlideContentInput.safeParse({
            ...data,
            content: data.content.map((block) =>
                block === selected ? { ...block, props: { ...block.props, [name]: value } } : block
            ),
        });
        if (result.success) {
            onChange(result.data);
            setError('');
        } else setError(`Check ${name}: ${result.error.issues[0]?.message ?? 'Invalid value'}`);
    };
    const updateBlockText = (id: string, text: string) => {
        const result = zPuckSlideContentInput.safeParse({
            ...data,
            content: data.content.map((block) =>
                block.props.id === id && 'text' in block.props
                    ? {
                          ...block,
                          props: {
                              ...block.props,
                              text,
                              ...('format' in block.props ? { format: 'html' } : {}),
                          },
                      }
                    : block
            ),
        });
        if (result.success) onChange(result.data);
    };
    const updateBootstrapProperties = (patch: Readonly<Record<string, BootstrapPropertyValue>>) => {
        const result = zPuckSlideContentInput.safeParse({
            ...data,
            content: data.content.map((block) =>
                block === selected ? { ...block, props: { ...block.props, ...patch } } : block
            ),
        });
        if (result.success && validateSlideContent(result.data).success) {
            onChange(result.data);
            setError('');
        } else
            setError(
                result.success
                    ? 'This property would create an invalid component relationship.'
                    : (result.error.issues[0]?.message ?? 'Invalid property value')
            );
    };
    const updateContainer = (patch: Partial<NonNullable<SlideRootProps['container']>>) => {
        const container = {
            fluid: true,
            padding: 3,
            background: 'transparent' as const,
            ...data.root.props?.container,
            ...patch,
        };
        onChange({ ...data, root: { ...data.root, props: { ...data.root.props, container } } });
    };
    const insertionParent = (type: SlideBlock['type']) =>
        [...selectionPath]
            .reverse()
            .find((candidate) => canContainSlideBlock(candidate.type, type));
    const canInsert = (type: SlideBlock['type']) => {
        const owner = insertionParent(type);
        if (!owner) return canContainSlideBlock(undefined, type);
        return !(
            ['TableCaption', 'TableHead', 'TableFoot', 'Figcaption'].includes(type) &&
            data.content.some((item) => item.type === type && parentId(item) === owner.props.id)
        );
    };
    const addBootstrap = (type: BootstrapBlockType) => {
        const parent = insertionParent(type);
        if (!parent && !canContainSlideBlock(undefined, type)) return;
        const block = createBootstrapBlock(type, authoringUuid(), parent?.props.id);
        if (block.type === 'Text' && parent?.type === 'Cite') block.props.element = 'span';
        const additions: SlideBlock[] = [block];
        const child = (kind: BootstrapBlockType, owner: SlideBlock) => {
            const item = createBootstrapBlock(kind, authoringUuid(), owner.props.id);
            additions.push(item);
            return item;
        };
        if (['Accordion', 'Tabs', 'Carousel'].includes(type)) {
            const kind = type === 'Accordion' ? 'AccordionItem' : type === 'Tabs' ? 'Tab' : 'CarouselItem';
            for (let position = 0; position < 2; position += 1) {
                const item = child(kind, block);
                if ('eventKey' in item.props) item.props.eventKey = item.props.id;
                child('Text', item);
            }
        } else if (type === 'ButtonGroup') {
            child('Button', block);
            child('Button', block);
        } else if (type === 'Dropdown') {
            child('DropdownItem', block);
        } else if (type === 'Breadcrumb') {
            child('BreadcrumbItem', block);
        } else if (type === 'Ratio') {
            additions.push({type: 'Image', props: {...IMAGE_DEFAULT_PROPS, id: authoringUuid(), parentId: block.props.id}});
        } else if (type === 'Table') {
            const head = child('TableHead', block);
            const headRow = child('TableRow', head);
            child('Text', child('TableHeader', headRow));
            child('Text', child('TableHeader', headRow));
            const body = child('TableBody', block);
            const row = child('TableRow', body);
            child('Text', child('TableCell', row));
            child('Text', child('TableCell', row));
        } else if (type === 'ContentList') {
            child('Text', child('ContentListItem', block));
        } else if (type === 'DescriptionList') {
            child('Text', child('DescriptionTerm', block));
            child('Text', child('DescriptionDetails', block));
        } else if (type === 'Card') {
            const body = child('CardBody', block);
            child('CardTitle', body);
            child('CardText', body);
        } else if (type === 'CardGroup') {
            child('CardText', child('CardBody', child('Card', block)));
        } else if (type === 'ListGroup') {
            child('Text', child('ListGroupItem', block));
        } else if (type === 'Figure') {
            child('Text', block);
        } else if (
            [
                'Group', 'Reveal', 'Modal', 'Offcanvas', 'Tooltip', 'Popover', 'Toast', 'AccordionItem', 'Tab', 'CarouselItem',
                'Stack', 'Alert', 'ContentListItem', 'DescriptionTerm', 'DescriptionDetails',
                'Container',
                'Blockquote',
                'Figcaption',
                'TableCaption',
                'TableHeader',
                'TableCell',
                'ListGroupItem',
                'CardHeader',
                'CardBody',
                'CardFooter',
                'CardImageOverlay',
            ].includes(type)
        ) {
            child('Text', block);
        } else if (type === 'Cite') {
            const text = child('Text', block);
            if (text.type === 'Text') text.props.element = 'span';
        }
        if (data.content.length + additions.length > 100) {
            setError('A slide supports up to 100 components.');
            return;
        }
        const content = [...data.content];
        const tableOrder: Readonly<Record<string, number>> = {
            TableCaption: 0,
            TableHead: 1,
            TableBody: 2,
            TableFoot: 3,
        };
        const before =
            parent?.type === 'Table'
                ? content.findIndex(
                      (item) =>
                          parentId(item) === parent.props.id &&
                          (tableOrder[item.type] ?? 0) > (tableOrder[type] ?? 0)
                  )
                : -1;
        content.splice(before < 0 ? content.length : before, 0, ...additions);
        const next = { ...data, content };
        const result = validateSlideContent(next);
        if (!result.success) {
            setError(result.error.issues[0]?.message ?? 'Select a valid owning component.');
            return;
        }
        if (!onChange(next, 'Bootstrap component added')) return;
        selectBlock(block.props.id);
        onCloseAdd();
    };
    const simulatorFields = (
        <>
            {simulatorSource}
            <Form.Label htmlFor={`${tabId}-field-1`}>
                Size
                <Form.Select
                    id={`${tabId}-field-1`}
                    aria-label="Simulator size"
                    value={deviceSettings.size}
                    onChange={(event) => {
                        const result = zSlideSimulatorLayoutInput.shape.size.safeParse(
                            event.target.value
                        );
                        if (result.success)
                            updateSimulator({
                                size: result.data,
                            });
                    }}
                >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </Form.Select>
            </Form.Label>
            <Form.Label htmlFor={`${tabId}-field-2`}>
                Position
                <Form.Select
                    id={`${tabId}-field-2`}
                    aria-label="Simulator position"
                    value={deviceSettings.position}
                    onChange={(event) => {
                        const result = zSlideSimulatorLayoutInput.shape.position.safeParse(
                            event.target.value
                        );
                        if (result.success)
                            updateSimulator({
                                position: result.data,
                            });
                    }}
                >
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                </Form.Select>
            </Form.Label>
        </>
    );
    const simulatorSettingsPanel = (
        <details className="editor-panel" open>
            <summary>Simulator</summary>
            <div className="editor-panel-fields">{simulatorFields}</div>
        </details>
    );
    return (
        <section className="slide-authoring" aria-label="Slide editor" data-active-tab={tab} data-editing={editing}>
            <span role="status" className="visually-hidden">
                {moveAnnouncement}
            </span>
            <Modal
                show={editing && addOpen}
                onHide={onCloseAdd}
                aria-labelledby={addTitleId}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id={addTitleId}>Add component</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="row row-cols-2 row-cols-sm-3 g-3">
                        {(
                            [
                                'Row',
                                'Column',
                                'Heading',
                                'Paragraph',
                                'Callout',
                                'Image',
                                'Simulator',
                            ] as const
                        ).map((type) => (
                            <div className="col" key={type}>
                                <Button
                                    className="d-flex flex-column align-items-center justify-content-center gap-2 py-3 w-100 h-100"
                                    type="button"
                                    variant="outline-secondary"
                                    disabled={
                                        (type !== 'Simulator' && data.content.length >= 100) ||
                                        (type === 'Column' &&
                                            !data.content.some((block) => block.type === 'Row'))
                                    }
                                    onClick={() => {
                                        if (type === 'Simulator') {
                                            updateSimulator({ visible: true });
                                            selectBlock('__simulator__');
                                        } else {
                                            const id = authoringUuid();
                                            const column =
                                                insertionParent(type) ??
                                                (selected?.type === 'Column'
                                                    ? selected
                                                    : selected && parentId(selected)
                                                      ? data.content.find(
                                                            (block) =>
                                                                block.props.id ===
                                                                    parentId(selected) &&
                                                                block.type === 'Column'
                                                        )
                                                      : undefined);
                                            const row =
                                                selected?.type === 'Row'
                                                    ? selected
                                                    : (data.content.find(
                                                          (block) =>
                                                              block.type === 'Row' &&
                                                              column &&
                                                              block.props.id === parentId(column)
                                                      ) ??
                                                      data.content.find(
                                                          (block) => block.type === 'Row'
                                                      ));
                                            const block =
                                                type === 'Row'
                                                    ? {
                                                          type,
                                                          props: {
                                                              id,
                                                              gap: 3,
                                                              alignment: 'stretch' as const,
                                                              ...(column
                                                                  ? { parentId: column.props.id }
                                                                  : {}),
                                                          },
                                                      }
                                                    : type === 'Column'
                                                      ? {
                                                            type,
                                                            props: {
                                                                id,
                                                                parentId: row?.props.id ?? '',
                                                                width: 6,
                                                                mobileWidth: 12,
                                                            },
                                                        }
                                                      : type === 'Image'
                                                        ? {
                                                              type,
                                                              props: {
                                                                  id,
                                                                  ...IMAGE_DEFAULT_PROPS,
                                                                  ...(column
                                                                      ? {
                                                                            parentId:
                                                                                column.props.id,
                                                                        }
                                                                      : {}),
                                                              },
                                                          }
                                                        : type === 'Callout'
                                                          ? {
                                                                type,
                                                                props: {
                                                                    id,
                                                                    ...(column
                                                                        ? {
                                                                              parentId:
                                                                                  column.props.id,
                                                                          }
                                                                        : {}),
                                                                    text: 'Timed content',
                                                                    showAfterSeconds: 6,
                                                                    hideAfterSeconds: 13,
                                                                },
                                                            }
                                                          : {
                                                                type,
                                                                props: {
                                                                    id,
                                                                    ...(column
                                                                        ? {
                                                                              parentId:
                                                                                  column.props.id,
                                                                          }
                                                                        : {}),
                                                                    text:
                                                                        type === 'Heading'
                                                                            ? 'Slide heading'
                                                                            : 'Lesson text',
                                                                },
                                                            };
                                            onChange(
                                                { ...data, content: [...data.content, block] },
                                                'Component added'
                                            );
                                            selectBlock(id);
                                        }
                                        onCloseAdd();
                                    }}
                                >
                                    <i
                                        className={`bi ${COMPONENT_ICONS[type]} fs-2`}
                                        aria-hidden="true"
                                    />
                                    <span>{type}</span>
                                </Button>
                            </div>
                        ))}
                    </div>
                    <p className="small text-muted mt-3">
                        Select a component in the outline to add its parts. Tables, cards and lists
                        include starter content.
                    </p>
                    {bootstrapBlockGroups.map((group) => (
                        <section key={group.label} className="mt-3" aria-label={group.label}>
                            <h3 className="h6">{group.label}</h3>
                            <div className="d-flex flex-wrap gap-2">
                                {group.types.map((type) => (
                                    <Button
                                        key={type}
                                        variant="outline-secondary"
                                        disabled={!canInsert(type) || data.content.length >= 100}
                                        title={
                                            canInsert(type)
                                                ? `Add ${bootstrapBlockDefinition(type).label}`
                                                : 'Select an owning component in the outline first'
                                        }
                                        onClick={() => addBootstrap(type)}
                                    >
                                        {bootstrapBlockDefinition(type).label}
                                    </Button>
                                ))}
                            </div>
                        </section>
                    ))}
                </Modal.Body>
                <Modal.Footer>
                    <Button type="button" variant="secondary" onClick={onCloseAdd}>
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>

            {treeTarget &&
                createPortal(
                    <div className="slide-content-tree editor-panel">
                        <div className="editor-list-group">
                            {visibleBlocks.map((block) => {
                                const index = orderedBlocks.indexOf(block);
                                const hasChildren = data.content.some((child) => parentId(child) === block.props.id);
                                return (
                                <ReorderTarget
                                    className={`editor-list-row${block === selected ? ' selected' : selectionPath.includes(block) ? ' selection-ancestor' : ''}`}
                                    key={block.props.id}
                                    type={BLOCK_DRAG_TYPE}
                                    scope={parentId(block) ?? 'root'}
                                    label={`${index + 1}. ${componentLabel(block)}`}
                                    onMove={(source, after) =>
                                        moveBlock(source, block.props.id, after)
                                    }
                                >
                                    {hasChildren ? (
                                        <button
                                            type="button"
                                            className="editor-icon-action"
                                            style={{ marginLeft: `${componentDepth(block, data.content) * 0.75}rem` }}
                                            aria-label={`${collapsedBlocks.has(block.props.id) ? 'Expand' : 'Collapse'} ${componentLabel(block)} ${index + 1}`}
                                            aria-expanded={!collapsedBlocks.has(block.props.id)}
                                            onClick={() => toggleBranch(block.props.id)}
                                        >
                                            <i className={`bi bi-chevron-${collapsedBlocks.has(block.props.id) ? 'right' : 'down'}`} aria-hidden="true" />
                                        </button>
                                    ) : null}
                                    <button
                                        type="button"
                                        className="block-row editor-list-item"
                                        style={{
                                            paddingLeft: hasChildren ? '0.25rem' : `${2 + componentDepth(block, data.content) * 0.75}rem`,
                                        }}
                                        draggable
                                        onDragStart={(event) => {
                                            event.dataTransfer.setData(BLOCK_DRAG_TYPE, block.props.id);
                                            event.dataTransfer.setData(reorderScope(BLOCK_DRAG_TYPE, parentId(block) ?? 'root'), block.props.id);
                                            event.dataTransfer.effectAllowed = 'move';
                                        }}
                                        title={blockLabel(block)}
                                        aria-label={`${index + 1}. ${componentLabel(block)}`}
                                        onKeyDown={(event) => selectionKey(event, block.props.id)}
                                        data-outline-block={block.props.id}
                                        aria-pressed={block === selected}
                                        onClick={() => selectBlock(block.props.id)}
                                    >
                                        <span className="d-block text-truncate">
                                            {index + 1}. {componentLabel(block)}
                                        </span>
                                        {'text' in block.props && (
                                            <small className="d-block text-truncate text-muted">
                                                {blockText(block.props.text ?? '')}
                                            </small>
                                        )}
                                    </button>
                                    {block === selected && (
                                        <div className="list-row-actions">
                                            <button
                                                type="button"
                                                className="editor-icon-action"
                                                aria-label="Duplicate component"
                                                title="Duplicate component"
                                                disabled={
                                                    data.content.length +
                                                        blockFamily(data.content, block.props.id)
                                                            .length >
                                                    100
                                                }
                                                onClick={() => duplicateBlock(block.props.id)}
                                            >
                                                <EditorActionIcon action="duplicate" />
                                            </button>
                                            <button
                                                type="button"
                                                className="editor-icon-action"
                                                aria-label="Delete block"
                                                title="Delete block"
                                                onClick={() => deleteBlock(block.props.id)}
                                            >
                                                <EditorActionIcon action="delete" />
                                            </button>
                                        </div>
                                    )}
                                </ReorderTarget>
                            );
                            })}
                            {data.root.props?.simulator?.visible && (
                                <div className="editor-list-row">
                                    <span
                                        className="p-1 flex-shrink-0 align-self-center lh-1"
                                        aria-hidden="true"
                                    >
                                        <i className="bi bi-phone" />
                                    </span>
                                    <button
                                        type="button"
                                        className="block-row editor-list-item"
                                        style={{ paddingLeft: '1rem' }}
                                        aria-pressed={selectedId === '__simulator__'}
                                        onClick={() => selectBlock('__simulator__')}
                                    >
                                        {data.content.length + 1}. Simulator
                                    </button>
                                    {selectedId === '__simulator__' && (
                                        <div className="list-row-actions">
                                            <button
                                                type="button"
                                                className="editor-icon-action"
                                                aria-label="Delete block"
                                                title="Delete block"
                                                onClick={() => {
                                                    updateSimulator({ visible: false });
                                                    setSelectedId('');
                                                }}
                                            >
                                                <EditorActionIcon action="delete" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>,
                    treeTarget
                )}
            <div
                role="tablist"
                aria-label="Slide editor views"
                className="nav nav-tabs slide-editor-tabs"
            >
                {EDITOR_TABS.map((name, index) => (
                    <button
                        type="button"
                        key={name}
                        role="tab"
                        id={`${tabId}-${index}`}
                        aria-controls={`${tabId}-panel`}
                        tabIndex={tab === name ? 0 : -1}
                        onKeyDown={(event) => {
                            const target =
                                event.key === 'ArrowRight'
                                    ? (index + 1) % EDITOR_TABS.length
                                    : event.key === 'ArrowLeft'
                                      ? (index + EDITOR_TABS.length - 1) % EDITOR_TABS.length
                                      : event.key === 'Home'
                                        ? 0
                                        : event.key === 'End'
                                          ? EDITOR_TABS.length - 1
                                          : undefined;
                            const next = target === undefined ? undefined : EDITOR_TABS[target];
                            if (next) {
                                event.preventDefault();
                                setTab(next);
                                event.currentTarget.parentElement
                                    ?.querySelector<HTMLButtonElement>(`[id="${tabId}-${target}"]`)
                                    ?.focus();
                            }
                        }}
                        className={`nav-link${tab === name ? ' active' : ''}`}
                        aria-selected={tab === name}
                        onClick={() => {
                            if (name === 'Advanced') setJson(JSON.stringify(data, null, 2));
                            setError('');
                            setTab(name);
                        }}
                    >
                        {name}
                    </button>
                ))}
            </div>
            <div className="slide-editor-content">
                {error && (
                    <p role="alert" className="text-danger p-2">
                        {error}
                    </p>
                )}
                {inspectorTarget &&
                    createPortal(
                        <aside className="slide-block-properties" aria-label="Block properties">
                            {!selected && selectedId !== '__simulator__' && (
                                <details className="editor-panel" open>
                                    <summary>Slide properties</summary>
                                    <div className="editor-panel-fields">
                                        {' '}
                                        <PuckPropertyField<string>
                                            field={slideFields.title}
                                            value={data.root.props?.title ?? ''}
                                            onChange={(title) =>
                                                onChange({
                                                    ...data,
                                                    root: {
                                                        ...data.root,
                                                        props: { ...data.root.props, title },
                                                    },
                                                })
                                            }
                                        />
                                        <Form.Label>
                                            Slide container
                                            <Form.Select aria-label="Slide container" value={String(data.root.props?.container?.fluid ?? true)} onChange={(event) => {
                                                const value = event.target.value;
                                                if (value === 'true' || value === 'false') updateContainer({fluid: value === 'true'});
                                                else if (value === 'sm' || value === 'md' || value === 'lg' || value === 'xl' || value === 'xxl') updateContainer({fluid: value});
                                            }}>
                                                <option value="true">Full width</option>
                                                <option value="false">Responsive fixed width</option>
                                                {['sm','md','lg','xl','xxl'].map((value) => <option key={value} value={value}>Full width below {value}</option>)}
                                            </Form.Select>
                                        </Form.Label>
                                        <Form.Label>
                                            Slide padding
                                            <Form.Select
                                                aria-label="Slide padding"
                                                value={data.root.props?.container?.padding ?? 3}
                                                onChange={(event) =>
                                                    updateContainer({
                                                        padding: Number(event.target.value),
                                                    })
                                                }
                                            >
                                                {[0, 1, 2, 3, 4, 5].map((value) => (
                                                    <option key={value} value={value}>
                                                        {value}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Form.Label>
                                        <Form.Label>
                                            Slide background
                                            <Form.Select
                                                aria-label="Slide background"
                                                value={
                                                    data.root.props?.container?.background ??
                                                    'transparent'
                                                }
                                                onChange={(event) => {
                                                    const result = zPuckSlideContentInput.safeParse(
                                                        {
                                                            ...data,
                                                            root: {
                                                                props: {
                                                                    ...data.root.props,
                                                                    container: {
                                                                        fluid: true,
                                                                        padding: 3,
                                                                        ...data.root.props
                                                                            ?.container,
                                                                        background:
                                                                            event.target.value,
                                                                    },
                                                                },
                                                            },
                                                        }
                                                    );
                                                    if (result.success) onChange(result.data);
                                                }}
                                            >
                                                {[
                                                    'transparent',
                                                    'body',
                                                    'primary',
                                                    'secondary',
                                                    'success',
                                                    'info',
                                                    'warning',
                                                    'danger',
                                                    'light',
                                                    'dark',
                                                ].map((value) => (
                                                    <option key={value} value={value}>
                                                        {value}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Form.Label>
                                        {settings}
                                    </div>
                                </details>
                            )}
                            {selectedId === '__simulator__' && (
                                <>
                                    {simulatorSettingsPanel}
                                    <div ref={simulatorEventsRef} />
                                </>
                            )}
                            {selected && isBootstrapBlock(selected) && (
                                <details className="editor-panel" open>
                                    <summary>
                                        {bootstrapBlockDefinition(selected.type).label}
                                    </summary>
                                    <div className="editor-panel-fields">
                                        <BootstrapProperties
                                            blocks={data.content}
                                            block={selected}
                                            onChange={updateBootstrapProperties}
                                        />
                                    </div>
                                </details>
                            )}
                            {selected && !isBootstrapBlock(selected) && (
                                <details className="editor-panel" open>
                                    <summary>{selected.type} </summary>
                                    <div className="editor-panel-fields">
                                        <small
                                            className="text-muted"
                                            aria-label="Component location"
                                        >
                                            {[
                                                data.root.props?.title || 'Slide',
                                                ...selectionPath.map((block) => block.type),
                                            ].join(' / ')}
                                        </small>
                                        {selected.type === 'Image' && (
                                            <ImageFields
                                                props={selected.props}
                                                onChange={updateSelectedProperty}
                                            />
                                        )}
                                        <details>
                                            <summary>Appearance and spacing</summary>
                                            <BootstrapProperties block={selected} onChange={(patch) => {
                                                const result = zPuckSlideContentInput.safeParse({ ...data, content: data.content.map((block) => block === selected ? { ...block, props: { ...block.props, ...patch } } : block) });
                                                if (result.success) onChange(result.data);
                                            }} />
                                        </details>
                                        <LayoutPresets
                                            selected={selected}
                                            data={data}
                                            onChange={onChange}
                                        />
                                        {(selected.type === 'Row' || selected.type === 'Column') && (
                                            <LayoutPropertyFields block={selected} onChange={updateSelectedProperty} />
                                        )}

                                        {selected.type !== 'Row' &&
                                            selected.type !== 'Column' &&
                                            selected.type !== 'Image' && (
                                                <>
                                                    {selected.type === 'Heading' && (
                                                        <Form.Label htmlFor={`${tabId}-field-4`}>
                                                            Heading level
                                                            <Form.Select
                                                                id={`${tabId}-field-4`}
                                                                aria-label="Heading level"
                                                                value={selected.props.level ?? 2}
                                                                onChange={(event) =>
                                                                    updateSelectedProperty(
                                                                        'level',
                                                                        Number(event.target.value)
                                                                    )
                                                                }
                                                            >
                                                                {[1, 2, 3, 4, 5, 6].map((level) => (
                                                                    <option
                                                                        key={level}
                                                                        value={level}
                                                                    >
                                                                        Heading {level}
                                                                    </option>
                                                                ))}
                                                            </Form.Select>
                                                        </Form.Label>
                                                    )}
                                                    <Form.Label htmlFor={`${tabId}-field-5`}>
                                                        Text alignment
                                                        <Form.Select
                                                            id={`${tabId}-field-5`}
                                                            aria-label="Text alignment"
                                                            value={selected.props.alignment ?? ''}
                                                            onChange={(event) =>
                                                                updateSelectedProperty(
                                                                    'alignment',
                                                                    event.target.value || null
                                                                )
                                                            }
                                                        >
                                                            <option value="">Default</option>
                                                            <option value="start">Start</option>
                                                            <option value="center">Center</option>
                                                            <option value="end">End</option>
                                                        </Form.Select>
                                                    </Form.Label>
                                                    <Form.Label htmlFor={`${tabId}-field-6`}>
                                                        Spacing after
                                                        <Form.Select
                                                            id={`${tabId}-field-6`}
                                                            aria-label="Spacing after"
                                                            value={selected.props.spacing ?? ''}
                                                            onChange={(event) =>
                                                                updateSelectedProperty(
                                                                    'spacing',
                                                                    event.target.value || null
                                                                )
                                                            }
                                                        >
                                                            <option value="">Default</option>
                                                            <option value="compact">Compact</option>
                                                            <option value="normal">Normal</option>
                                                            <option value="relaxed">Relaxed</option>
                                                        </Form.Select>
                                                    </Form.Label>
                                                    {selected.type === 'Callout' && (
                                                        <Form.Label htmlFor={`${tabId}-field-7`}>
                                                            Callout style
                                                            <Form.Select
                                                                id={`${tabId}-field-7`}
                                                                aria-label="Callout style"
                                                                value={selected.props.variant ?? ''}
                                                                onChange={(event) =>
                                                                    updateSelectedProperty(
                                                                        'variant',
                                                                        event.target.value || null
                                                                    )
                                                                }
                                                            >
                                                                <option value="">Default</option>
                                                                {[
                                                                    'primary',
                                                                    'secondary',
                                                                    'success',
                                                                    'info',
                                                                    'warning',
                                                                    'danger',
                                                                ].map((variant) => (
                                                                    <option
                                                                        key={variant}
                                                                        value={variant}
                                                                    >
                                                                        {variant[0]?.toUpperCase()}
                                                                        {variant.slice(1)}
                                                                    </option>
                                                                ))}
                                                            </Form.Select>
                                                        </Form.Label>
                                                    )}
                                                </>
                                            )}
                                        {selected.type === 'Callout' && (
                                            <>
                                                {selected.type === 'Callout' &&
                                                    (
                                                        [
                                                            'showAfterSeconds',
                                                            'hideAfterSeconds',
                                                        ] as const
                                                    ).map((field) => (
                                                        <AuthoringNumberField
                                                            key={field}
                                                            path={[
                                                                'content',
                                                                slideId,
                                                                'content',
                                                                data.content.indexOf(selected),
                                                                'props',
                                                                field,
                                                            ]}
                                                            label={calloutTimingFields[field].label}
                                                            error={
                                                                field === 'hideAfterSeconds' &&
                                                                selected.props.hideAfterSeconds <=
                                                                    selected.props.showAfterSeconds
                                                                    ? 'Hide time must be later than show time.'
                                                                    : undefined
                                                            }
                                                            min={0}
                                                            max={120}
                                                            step={0.1}
                                                            value={selected.props[field]}
                                                            onChange={(value) => {
                                                                if (!Number.isFinite(value)) return;
                                                                onChange({
                                                                    ...data,
                                                                    content: data.content.map(
                                                                        (block) =>
                                                                            block === selected
                                                                                ? {
                                                                                      ...selected,
                                                                                      props: {
                                                                                          ...selected.props,
                                                                                          [field]:
                                                                                              Math.min(
                                                                                                  120,
                                                                                                  Math.max(
                                                                                                      0,
                                                                                                      value
                                                                                                  )
                                                                                              ),
                                                                                      },
                                                                                  }
                                                                                : block
                                                                    ),
                                                                });
                                                            }}
                                                        />
                                                    ))}
                                            </>
                                        )}
                                    </div>
                                </details>
                            )}
                        </aside>,
                        inspectorTarget
                    )}
                {tab === 'Lesson settings' && (
                    <div
                        className="slide-editor-properties"
                        role="tabpanel"
                        id={`${tabId}-panel`}
                        aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                    >
                        <h3 className="h6">Lesson settings</h3>
                        {properties}
                        <div ref={narrationSettingsRef} />
                    </div>
                )}
                {tab === 'Advanced' &&
                    (jsonEditor ?? (
                        <div
                            className="slide-editor-properties"
                            role="tabpanel"
                            id={`${tabId}-panel`}
                            aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                        >
                            <Form.Label htmlFor={`${tabId}-field-8`}>
                                Slide JSON
                                <Form.Control
                                    id={`${tabId}-field-8`}
                                    as="textarea"
                                    rows={20}
                                    value={json}
                                    onChange={(event) => setJson(event.target.value)}
                                />
                            </Form.Label>
                            <Button
                                variant="primary"
                                type="button"
                                onClick={() => {
                                    try {
                                        const result = zPuckSlideContentInput.safeParse(
                                            JSON.parse(json)
                                        );
                                        if (!result.success) throw new Error();
                                        onChange(result.data);
                                        setError('');
                                    } catch {
                                        setError('Invalid slide JSON. Your slide was kept.');
                                    }
                                }}
                            >
                                Apply JSON
                            </Button>
                            {error && <p role="alert">{error}</p>}
                        </div>
                    ))}
                {tab === 'Canvas' && (
                    <div
                        className="slide-editor-layout"
                        role="tabpanel"
                        id={`${tabId}-panel`}
                        aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                    >
                        {editing && (
                            <nav
                                aria-label="Component selection"
                                className="selection-path d-flex flex-wrap align-items-center gap-1 p-2 border-bottom"
                            >
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    type="button"
                                    aria-current={!selectedId ? 'location' : undefined}
                                    onClick={() => selectBlock('')}
                                >
                                    {data.root.props?.title || 'Slide'}
                                </Button>
                                {selectionPath.map((block, index) => (
                                    <span
                                        key={block.props.id}
                                        className="d-flex align-items-center gap-1"
                                    >
                                        <span aria-hidden="true">/</span>
                                        <Button
                                            size="sm"
                                            variant={
                                                block === selected ? 'primary' : 'outline-secondary'
                                            }
                                            type="button"
                                            aria-current={
                                                block === selected ? 'location' : undefined
                                            }
                                            onClick={() => selectBlock(block.props.id)}
                                        >
                                            {componentLabel(block)}
                                            {index < selectionPath.length - 1
                                                ? ` ${data.content.indexOf(block) + 1}`
                                                : ''}
                                        </Button>
                                    </span>
                                ))}
                                {selectedId === '__simulator__' && (
                                    <span className="d-flex align-items-center gap-1">
                                        <span aria-hidden="true">/</span>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            type="button"
                                            aria-current="location"
                                            onClick={() => selectBlock('__simulator__')}
                                        >
                                            Simulator
                                        </Button>
                                    </span>
                                )}
                                <div className="ms-auto">
                                    <ViewportSelect
                                        label="Canvas width"
                                        value={canvasWidth}
                                        onChange={setCanvasWidth}
                                    />
                                </div>
                                {selected && onCopyBlock && (
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant="outline-secondary"
                                        onClick={() => onCopyBlock(selected.props.id)}
                                    >
                                        Copy to slide…
                                    </Button>
                                )}
                                <EditorKeyboardHelp />
                            </nav>
                        )}
                        <div className="lesson-canvas-scroll">
                            <div
                                className="lesson-slide lesson-slide-with-device slide-editor-canvas"
                                style={{
                                    width: viewportWidth(
                                        editing ? canvasWidth : (previewViewport ?? 'full')
                                    ),
                                }}
                                data-viewport={editing ? canvasWidth : (previewViewport ?? 'full')}
                                data-transition={transition}
                                ref={canvas}
                                role="group"
                                aria-label="Slide canvas"
                                onDoubleClickCapture={(event) => {
                                    if (
                                        !editing ||
                                        !(event.target instanceof Element) ||
                                        event.target.closest('[data-puck-overlay-portal]')
                                    )
                                        return;
                                    const id = canvasBlockId(event.target);
                                    if (id) {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        startInline(id);
                                    }
                                }}
                                onKeyDownCapture={(event) => {
                                    if (
                                        !(event.target instanceof Element) ||
                                        event.target.closest('[data-puck-overlay-portal]')
                                    )
                                        return;
                                    const id = canvasBlockId(event.target);
                                    if (id && editing) selectionKey(event, id);
                                }}
                                onClickCapture={(event) => {
                                    const node = event.target;
                                    if (
                                        node instanceof Element &&
                                        !node.closest('[data-puck-overlay-portal]')
                                    ) {
                                        const id = canvasBlockId(node);
                                        if (id && editing) {
                                            event.stopPropagation();
                                            if (node.closest('a')) event.preventDefault();
                                            if (id === selectedId && !inlineId) startInline(id);
                                            else selectBlock(id);
                                        }
                                    }
                                }}
                            >
                                {editing ? (
                                    <CanvasInlineContext.Provider
                                        value={{
                                            id: inlineId,
                                            change: updateBlockText,
                                            close: closeInline,
                                        }}
                                    >
                                        <CanvasToolsContext.Provider
                                            value={{
                                                data,
                                                selectedId,
                                                change: onChange,
                                                inspectImage: () => {
                                                    inspectorTarget
                                                        ?.querySelector<HTMLInputElement>(
                                                            'input, textarea, select, [contenteditable="true"]'
                                                        )
                                                        ?.focus();
                                                },
                                            }}
                                        >
                                            <LayoutData.Provider
                                                value={{ data, timeMs: 0, editing: true }}
                                            >
                                                <SlideInteractionProvider authoring blocks={data.content}>
                                                <InteractiveSlideCanvas
                                                    config={canvasConfig}
                                                    data={data}
                                                    selectedId={selectedId}
                                                    onSelect={selectBlock}
                                                    onChange={onChange}
                                                />
                                                </SlideInteractionProvider>
                                            </LayoutData.Provider>
                                        </CanvasToolsContext.Provider>
                                    </CanvasInlineContext.Provider>
                                ) : (
                                    children
                                )}
                                {timelineOverlay}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
