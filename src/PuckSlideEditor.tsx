import { EmptyContent } from '@signalsafe/content-editor-react/EmptyContent';
import { EditorCanvasSettings } from '@signalsafe/content-editor-react/EditorCanvasSettings';
import { ComponentPickerIcon } from '@signalsafe/content-editor-react/ComponentPickerIcon';
import { EditorCanvasScroll } from '@signalsafe/content-editor-react/EditorCanvasScroll';
import { ColumnContent } from '@signalsafe/content-editor-react/ColumnContent';
import { useCanvasThemeAttributes } from '@signalsafe/content-editor-react/CanvasTheme';
import { isCanvasInteractionTarget, isCanvasPointerInteractionTarget } from '@signalsafe/content-editor-react/contentEditingCommands';
import { EditorContainerFields, editorContainerFluid } from '@signalsafe/content-editor-react/EditorContainerFields';
import { hasBootstrapInlineTextContent, isBootstrapInlineTextBlock } from '@signalsafe/content-editor-react/BootstrapInlineCanvasEditor';
import { useCanvasSelectionScroll } from '@signalsafe/content-editor-react/useCanvasSelectionScroll';
import { EditorPanel } from '@signalsafe/content-editor-react/EditorPanel';
import { EditorTabs } from '@signalsafe/content-editor-react/EditorTabs';
import { EditorStatusBar } from '@signalsafe/content-editor-react/EditorStatusBar';
import { EditorCanvasToolbar } from '@signalsafe/content-editor-react/EditorCanvasToolbar';
import { findOutlineElement } from '@signalsafe/content-editor-react/collectionNavigation';
import { contentEditingCommand, isContentEditingTarget } from '@signalsafe/content-editor-react/contentEditingCommands';
import { insertContentFamily } from '@signalsafe/content-editor-react/contentInsertion';
import { useContentSelection } from '@signalsafe/content-editor-react/useContentSelection';
import { ContentOutline } from '@signalsafe/content-editor-react/ContentOutline';
import { createBootstrapFamily } from '@signalsafe/content-editor-react/bootstrapFamilies';
import { ComponentPicker } from '@signalsafe/content-editor-react/ComponentPicker';
import { slideContentPolicy, slideActions } from './slideContentPolicy';
import type { ZodError } from 'zod';
import { SlideInteractionProvider } from './SlideInteractions';
import {
    columnLayoutStyle,
    responsiveContainerClassName,
} from '@signalsafe/content-editor-react/responsiveLayout';
import { slideAppearance, spacingStyles, headingAppearance } from '@signalsafe/content-editor-react/slideAppearance';
import { InteractiveSlideCanvas } from './PuckCanvasAdapter';
import type {
    PuckSlideData,
    SlideCanvasComponents as Components,
    SlideCanvasSlotComponents,
    SlideCanvasSlotRootProps,
    SlideCanvasRootProps as SlideRootProps,
} from './slideCanvasTypes';
import { headingMarkdown } from './headingMarkdown';
import { ViewportSelect, viewportWidth, type LessonViewport } from './ResponsiveViewport';
import { focusIssueField } from './qualityIssues';
import { useCanvasOverflow } from './useCanvasOverflow';
import { ContentKeyboardHelp } from '@signalsafe/content-editor-react/ContentKeyboardHelp';
import { CanvasToolsContext, CanvasImage, ColumnResizeHandle } from './CanvasLayoutTools';
import { InlineCanvasEditor } from '@signalsafe/content-editor-react/InlineCanvasEditor';
import { AuthoringNumberField } from './authoringNumbers';
import {
    blockFamily,
    duplicateBlockFamily,
    reorderBlocks,
    removeBlockFamily,
} from '@signalsafe/content-editor-react/authoringActions';
import { layoutParent as parentId, layoutAncestorIds, layoutSelectionPath, orderedSlideBlocks } from '@signalsafe/content-editor-react/layout';
import { validateSlideContent } from './slideDocument';
import { Button, Col, Container, Form, Modal } from 'react-bootstrap';
import { BootstrapBlockRenderer } from '@signalsafe/content-editor-react/BootstrapBlockRenderer';
import { BootstrapInlineCanvasEditor } from '@signalsafe/content-editor-react/BootstrapInlineCanvasEditor';
import { BootstrapProperties } from '@signalsafe/content-editor-react/BootstrapProperties';
import {
    bootstrapBlockDefinition,
    isBootstrapBlock,
    isBootstrapBlockType,
    type BootstrapBlock,
    type BootstrapBlockType,
    type BootstrapPropertyValue,
} from '@signalsafe/content-editor-react/bootstrapRegistry';
import { authoringUuid } from '@signalsafe/content-editor-react/authoringUuid';
import { IMAGE_DEFAULT_PROPS } from './LessonImage';
import { ImageAssetPicker } from './ImageAssetPicker';
import { EditorActionIcon } from '@signalsafe/content-editor-react/EditorActionIcon';
import { LessonMarkdown } from './LessonMarkdown';
import { slideFields, markdownField, calloutTimingFields, PuckPropertyField } from './puckFields';
import { createPortal } from 'react-dom';
import { type Config, type Data, type Fields, type PuckContext, type SlotComponent } from '@puckeditor/core';
import type {
    BootstrapProps,
    LessonSlide,
    PuckSlideContentInput,
    SlideSimulatorLayoutInput as SlideSimulatorSettings,
} from './contracts/types.gen';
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
    useCallback,
    type KeyboardEvent,
    type ReactNode,
} from 'react';

import { zPuckSlideContentInput, zSlideSimulatorLayoutInput } from './contracts/zod.gen';
function canvasBlockId(node: Element | null): string | undefined {
    const block = node?.closest<HTMLElement>('[data-block-id], [data-puck-component]');
    return block?.dataset.blockId ?? block?.dataset.puckComponent;
}
function componentLabel(block: SlideBlock): string {
    return isBootstrapBlock(block) ? bootstrapBlockDefinition(block.type).label : block.type;
}
const CORE_COMPONENT_TYPES = ['Heading', 'Paragraph', 'Callout', 'Simulator'] as const;
type CorePaletteType = typeof CORE_COMPONENT_TYPES[number];
function isCorePaletteType(type: string): type is CorePaletteType { return CORE_COMPONENT_TYPES.some(candidate => candidate === type); }
const EDITOR_TABS = ['Canvas', 'Settings', 'Source'] as const;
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

type SlideBlock = PuckSlideContentInput['content'][number];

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
    const layout = useSlideLayoutData();
    if (inline?.id === id)
        return (
            <InlineCanvasEditor
                type={type}
                headingLevel={headingLevel}
                text={text}
                onChange={(next) => inline.change(id, next)}
                onClose={inline.close}
            />
        );
    if (layout.editing && !text.trim())
        return <span className="content-empty-text">Add {type.toLowerCase()} text</span>;
    return children;
}

type SlideLayoutData = Readonly<{ data: PuckSlideData; timeMs: number; editing: boolean }>;
const LayoutData = createContext<SlideLayoutData | null>(null);
function useSlideLayoutData(): SlideLayoutData {
    // These private renderers are mounted only by the two provider-owned canvas paths below.
    return useContext(LayoutData) as SlideLayoutData;
}
const rowFields = {
    gap: { type: 'number', label: 'Spacing', min: 0, max: 5 },
    horizontalGap: { type: 'number', label: 'Horizontal gap', min: 0, max: 5 },
    verticalGap: { type: 'number', label: 'Vertical gap', min: 0, max: 5 },
    alignment: {
        type: 'select',
        label: 'Vertical alignment',
        options: ['start', 'center', 'end', 'stretch'].map((value) => ({ label: value, value })),
    },
} satisfies Fields<Components['Row']>;
const columnFields = {
    smallWidth: { type: 'number', label: 'Small width (out of 12)', min: 1, max: 12 },
    mediumWidth: { type: 'number', label: 'Medium width (out of 12)', min: 1, max: 12 },
    largeWidth: { type: 'number', label: 'Large width (out of 12)', min: 1, max: 12 },
    extraLargeWidth: { type: 'number', label: 'Extra large width (out of 12)', min: 1, max: 12 },
    offset: { type: 'number', label: 'Column offset', min: 0, max: 11 },
    order: { type: 'number', label: 'Column order', min: 0, max: 5 },
    width: { type: 'number', label: 'Desktop width (out of 12)', min: 1, max: 12 },
    mobileWidth: { type: 'number', label: 'Mobile width (out of 12)', min: 1, max: 12 },
} satisfies Fields<Omit<Components['Column'], 'parentId'>>;

const SimulatorSlot = createContext<ReactNode>(null);
function SlideRoot({
    children,
    container,
}: Readonly<{ id: string; children?: ReactNode } & Partial<Record<'container', SlideRootProps['container']>>>) {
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
type RootRenderer = NonNullable<Config<SlideCanvasSlotComponents, SlideCanvasSlotRootProps>['root']>['render'];
// SlotComponent is a pure render prop. Calling it retains the returned element's
// identity when Puck regenerates the slot function after an external data change.
const renderInteractiveSlideRoot: RootRenderer = (props) => (
    <SlideRoot {...props}>
        {props.slideBlocks()}
    </SlideRoot>
);

const SPACING_CLASSES = { compact: 'mb-2', normal: 'mb-3', relaxed: 'mb-4' } as const;
function textAppearance(
    props: Pick<Components['Paragraph'], 'alignment' | 'spacing'> & Partial<BootstrapProps>,
): string {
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
    ...appearance
}: Readonly<
    Components['Callout'] & {
        id: string;
        editing: boolean;
        selectedId: string;
    }
>) {
    const timeMs = useSlideLayoutData().timeMs;
    const variantClass = variant ? `alert alert-${variant}` : 'slide-callout';
    return (
        <aside
            data-block-id={id}
            data-authoring-text-boundary={editing ? true : undefined}
            data-selected={editing && id === selectedId ? true : undefined}
            data-narration-segment="timed"
            data-narration-id={id}
            aria-label={appearance.ariaLabel ?? undefined}
            style={spacingStyles(appearance)}
            className={`${variantClass} ${textAppearance({ alignment, spacing })} ${slideAppearance(appearance)}`}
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
    ref,
) {
    const inline = useContext(CanvasInlineContext);
    const layout = useSlideLayoutData();
    const tools = useContext(CanvasToolsContext);
    const empty = layout.editing && !isBootstrapInlineTextBlock(block) && bootstrapBlockDefinition(block.type).allowedChildren.length > 0
        && !layout.data.content.some(item => item.props.parentId === block.props.id);
    const editable =
        isBootstrapInlineTextBlock(block) && inline?.id === block.props.id;
    return (
        <BootstrapBlockRenderer
            block={block}
            surfaceProps={surfaceProps}
            elementRef={(node) => {
                canvasDragRef?.(node);
                // Private callers supply Puck's drag callback/null; DropZoneEdit forwards
                // its setRefs callback, while read-only rendering supplies no ref.
                (ref as PuckContext['dragRef'])?.(node);
            }}
        >
            {editable && isBootstrapInlineTextBlock(block) ? (
                <BootstrapInlineCanvasEditor
                    text={block.props.text}
                    format={block.props.format}
                    onChange={(text) => inline?.change(block.props.id, text)}
                    onClose={() => inline?.close()}
                />
            ) : inline && isBootstrapInlineTextBlock(block) && !hasBootstrapInlineTextContent(block) ? (
                <span className="content-empty-text">Add text</span>
            ) : empty ? <EmptyContent type={block.type} onClick={() => tools?.addContent?.(block.props.id)} /> : children}
        </BootstrapBlockRenderer>
    );
});
function BootstrapCanvasBlock({ id, puck, childBlocks: renderChildren }: Readonly<{ id: string; puck: PuckContext; childBlocks?: SlotComponent }>) {
    const layout = useSlideLayoutData();
    const tools = useContext(CanvasToolsContext);
    const block = layout.data.content.find((item) => item.props.id === id);
    if (!block || !isBootstrapBlock(block)) return <></>;
    const appearance = {
        'data-block-id': id,
        'data-narration-segment': 'text' in block.props ? 'intro' : undefined,
        'data-selected': tools?.selectedId === id ? true : undefined,
    };
    if (layout.editing && renderChildren)
        return <>{renderChildren({
            as: BootstrapSurface,
            block,
            canvasDragRef: puck.dragRef,
            ...appearance,
        })}</>;
    return <BootstrapSurface block={block} ref={puck.dragRef} {...appearance} />;
}

function CanvasColumn({ id, width, mobileWidth, puck, childBlocks: renderChildren, ...appearance }: Readonly<Components['Column'] & { id: string; puck: PuckContext; childBlocks?: SlotComponent }>) {
    const layout = useSlideLayoutData();
    const tools = useContext(CanvasToolsContext);
    const empty = !layout.data.content.some(block => block.props.parentId === id);
    return <Col ref={puck.dragRef} data-block-id={id} data-selected={id === tools?.selectedId ? true : undefined}
        aria-label={appearance.ariaLabel ?? undefined} data-bs-theme={appearance.colorMode ?? undefined} className={`lesson-layout-column ${slideAppearance(appearance)} ${appearance.cssClasses ?? ""}`}
        style={{ ...spacingStyles(appearance), ...columnLayoutStyle({ ...appearance, mobileWidth, width }) }}>
        {renderChildren?.({ as: ColumnContent, empty, onAdd: () => tools?.addContent?.(id) })}
        <ColumnResizeHandle id={id} />
    </Col>;
}

function childSlot(type: BootstrapBlockType) {
    return { type: 'slot' as const, allow: [...slideContentPolicy.definition(type).allowedChildren] };
}

function authoringConfig(selectedId: string): Config<SlideCanvasSlotComponents, SlideCanvasSlotRootProps> {
    const config: Config<SlideCanvasSlotComponents, SlideCanvasSlotRootProps> = {
        root: {
            fields: {
                ...slideFields,
                slideBlocks: { type: 'slot', allow: slideContentPolicy.types.filter((type) => slideContentPolicy.canContain(undefined, type)) },
            },
            render: renderInteractiveSlideRoot,
        },
        components: {
            FormLabel: { inline: true, render: BootstrapCanvasBlock },
            FormControl: { inline: true, render: BootstrapCanvasBlock },
            FormSelect: { inline: true, render: BootstrapCanvasBlock },
            FormRange: { inline: true, render: BootstrapCanvasBlock },
            TabContainer: { inline: true, render: BootstrapCanvasBlock },
            TabContent: { inline: true, render: BootstrapCanvasBlock },
            TabPane: { inline: true, render: BootstrapCanvasBlock },
            Navbar: { inline: true, render: BootstrapCanvasBlock },
            NavbarBrand: { inline: true, render: BootstrapCanvasBlock },
            NavbarToggle: { inline: true, render: BootstrapCanvasBlock },
            NavbarCollapse: { inline: true, render: BootstrapCanvasBlock },
            Nav: { inline: true, render: BootstrapCanvasBlock },
            NavLink: { inline: true, render: BootstrapCanvasBlock },
            Pagination: { inline: true, render: BootstrapCanvasBlock },
            PaginationItem: { inline: true, render: BootstrapCanvasBlock },
            InputGroup: { inline: true, render: BootstrapCanvasBlock },
            InputGroupText: { inline: true, render: BootstrapCanvasBlock },
            ProgressGroup: { inline: true, render: BootstrapCanvasBlock },
            DropdownDivider: { inline: true, render: BootstrapCanvasBlock },
            DropdownHeader: { inline: true, render: BootstrapCanvasBlock },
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
            CloseButton: { inline: true, render: BootstrapCanvasBlock },
            Placeholder: { inline: true, render: BootstrapCanvasBlock },
            PlaceholderButton: { inline: true, render: BootstrapCanvasBlock },
            Spinner: { inline: true, render: BootstrapCanvasBlock },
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
                fields: { ...rowFields, childBlocks: childSlot('Row') },
                defaultProps: { gap: 3, alignment: 'stretch', childBlocks: [] },
                render: BootstrapCanvasBlock,
            },
            Column: {
                inline: true,
                fields: { ...columnFields, parentId: { type: 'text', label: 'Row' }, childBlocks: childSlot('Column') },
                defaultProps: { parentId: '', width: 6, mobileWidth: 12, childBlocks: [] },
                render: CanvasColumn,
            },
            Heading: {
                fields: { text: markdownField },
                defaultProps: { text: 'Slide heading' },
                render: ({ id, text, level, alignment, spacing, ...appearance }) => (
                    <div
                        data-block-id={id}
                        data-selected={id === selectedId ? true : undefined}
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
                            <LessonMarkdown
                                components={headingMarkdown(level, headingAppearance(appearance))}
                            >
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
                        data-selected={id === selectedId ? true : undefined}
                        aria-label={appearance.ariaLabel ?? undefined}
                        style={spacingStyles(appearance)}
                        className={`slide-paragraph ${textAppearance({ alignment, spacing })} ${slideAppearance(appearance)}`}
                        data-authoring-text-boundary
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
                    <div data-block-id={id} data-selected={id === selectedId ? true : undefined}>
                        <CanvasImage id={id} {...props} />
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
                render: (props) => <TimedCallout {...props} editing selectedId={selectedId} />,
            },
        },
    };
    for (const type of slideContentPolicy.types) {
        if (!isBootstrapBlockType(type) || type === 'Row' || type === 'Column') continue;
        const slot = childSlot(type);
        if (slot.allow.length) config.components[type].fields = {
            ...config.components[type].fields,
            childBlocks: slot,
        };
    }
    return config;
}

function ReadOnlyBlock({ block }: Readonly<{ block: SlideBlock }>) {
    const layout = useSlideLayoutData();
    const descendants = layout.data.content.filter((item) => parentId(item) === block.props.id);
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
        case 'Heading':
            return (
                <div
                    data-block-id={block.props.id}
                    data-narration-segment="intro"
                    aria-label={block.props.ariaLabel ?? undefined}
                    style={spacingStyles(block.props)}
                    className={textAppearance(block.props)}
                >
                    <LessonMarkdown
                        components={headingMarkdown(
                            block.props.level ?? undefined,
                            headingAppearance(block.props),
                        )}
                    >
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
        case 'Callout':
            return <TimedCallout {...block.props} editing={false} selectedId="" />;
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
}: Readonly<{
    data: PuckSlideData;
    timeMs?: number;
    simulator?: ReactNode;
    resetKey?: string | number;
    playbackActive?: boolean;
    onNavigate?: (direction: 'next' | 'previous') => void;
    canNavigate?: { next: boolean; previous: boolean };
}>) {
    const layout = useMemo(() => simulatorSettings(data), [data]);
    const layoutData = useMemo(() => ({ data, timeMs, editing: false }), [data, timeMs]);
    return (
        <SimulatorLayout.Provider value={layout}>
            <SimulatorSlot.Provider value={simulator}>
                <SlideInteractionProvider
                    playbackActive={playbackActive}
                    resetKey={resetKey}
                    blocks={data.content}
                    onNavigate={onNavigate}
                    canNavigate={canNavigate}
                >
                    <LayoutData.Provider value={layoutData}>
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

const propertyKeyOrder = new Intl.Collator('en').compare;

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
    onViewportChange,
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
    onViewportChange?: (viewport: LessonViewport) => void;
    onCopyBlock?: (id: string) => void;
    onOverflowChange?: (ids: string[]) => void;
    narrationSettingsRef: (element: HTMLDivElement | null) => void;
    settings: ReactNode;
    inspectorTarget: HTMLElement | null;
    treeTarget: HTMLElement | null;
    slideId: string;
    data: Data<Components, SlideRootProps>;
    onChange: (data: Data<Components, SlideRootProps>, label?: string, group?: string) => void;
    editing: boolean;
    timeMs: number;
    transition: LessonSlide['transition'];
    simulator: ReactNode;
}>) {
    const layout = useMemo(() => simulatorSettings(data), [data]);
    return (
        <SimulatorLayout.Provider value={layout}>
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
                    onViewportChange={onViewportChange}
                    onCopyBlock={onCopyBlock}
                    onOverflowChange={onOverflowChange}
                    simulatorEventsRef={simulatorEventsRef}
                    simulatorSource={simulatorSource}
                    timelineOverlay={timelineOverlay}
                    editing={editing}
                >
                    <LessonSlidePreview
                        data={data}
                        timeMs={timeMs}
                        simulator={simulator}
                        resetKey={interactionResetKey}
                        playbackActive={playbackActive}
                        onNavigate={onNavigate}
                        canNavigate={canNavigate}
                    />
                </SlideAuthoringEditor>
            </SimulatorSlot.Provider>
        </SimulatorLayout.Provider>
    );
}

/** Called only for an unsuccessful safeParse, whose producer has emitted an issue. */
function parseFailureMessage(error: ZodError): string {
    const firstIssue = error.issues[0];
    return firstIssue.message;
}

function transitionFrames(transition: LessonSlide['transition']): Keyframe[] {
    if (transition === 'slide')
        return [
            { opacity: 0, transform: 'translateX(25px)' },
            { opacity: 1, transform: 'translateX(0)' },
        ];
    if (transition === 'zoom')
        return [
            { opacity: 0, transform: 'scale(.96)' },
            { opacity: 1, transform: 'scale(1)' },
        ];
    return [{ opacity: 0 }, { opacity: 1 }];
}
type PendingFocusTarget = 'outline' | 'tools' | 'inspector';

function pendingFocusTarget(
    pending: Readonly<{ id: string; target: PendingFocusTarget }>,
    canvas: HTMLElement | null,
    inspector: HTMLElement | null,
    tree: HTMLElement | null,
): HTMLElement | null | undefined {
    if (pending.target === 'inspector')
        return inspector?.querySelector<HTMLElement>(
            'input, textarea, select, [contenteditable="true"]',
        );
    if (pending.target === 'tools')
        return findOutlineElement(canvas, 'data-block-id', pending.id)
            ?.querySelector<HTMLElement>('button, input, select');
    return pending.id ? findOutlineElement(tree, 'data-outline-block', pending.id) : tree?.closest('.slide-tree-list')?.querySelector<HTMLElement>('[data-outline-collection][aria-current=step]');
}

type CoreBlockType = Exclude<CorePaletteType, 'Simulator'>;
function createCoreBlock(
    type: CoreBlockType,
    id: string,
    column: SlideBlock | undefined,
): SlideBlock {
    const owner = column ? { parentId: column.props.id } : {};
    switch (type) {
        case 'Callout':
            return {
                type,
                props: {
                    id,
                    ...owner,
                    text: 'Timed content',
                    showAfterSeconds: 6,
                    hideAfterSeconds: 13,
                },
            };
        default:
            return {
                type,
                props: { id, ...owner, text: type === 'Heading' ? 'Slide heading' : 'Lesson text' },
            };
    }
}

function consumeSelectionEvent(event: KeyboardEvent<HTMLElement>): void {
    event.preventDefault();
    event.stopPropagation();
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
    onViewportChange,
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
    onViewportChange?: (viewport: LessonViewport) => void;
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
    onChange: (data: PuckSlideData, label?: string, group?: string) => void;
    children: ReactNode;
}>) {
    const canvasThemeAttributes = useCanvasThemeAttributes();
    const [tab, setTab] = useState<EditorTab>('Canvas');
    const canvas = useRef<HTMLFieldSetElement>(null);
    const rootBreadcrumb = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (
            editing ||
            tab !== 'Canvas' ||
            transition === 'none' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )
            return;
        const animation = canvas.current?.animate?.(transitionFrames(transition), {
            duration: 400,
            easing: 'ease-out',
        });
        return () => animation?.cancel();
    }, [slideId, transition, editing, tab]);

    const tabId = useId();
    const addTitleId = useId();
    useEffect(() => {
        setTab('Canvas');
    }, [editing]);
    const { selectedId, setSelectedId, inlineId, setInlineId, collapsedBlocks, toggleBranch, revealAncestors } = useContentSelection(slideSelectionKey);
    const revealCanvasSelection = useCanvasSelectionScroll(canvas, selectedId);
    const canvasConfig = useMemo(() => authoringConfig(selectedId), [selectedId]);
    const orderedBlocks = orderedSlideBlocks(data.content);
    const visibleBlocks = orderedBlocks.filter((block) =>
        layoutAncestorIds(block, data.content).every((id) => !collapsedBlocks.has(id)),
    );
    const [moveAnnouncement, setMoveAnnouncement] = useState('');
    const pendingFocus = useRef<{ id: string; target: PendingFocusTarget } | null>(
        null,
    );
    const [focusRevision, setFocusRevision] = useState(0);
    const requestFocus = useCallback((id: string, target: PendingFocusTarget) => {
        pendingFocus.current = { id, target };
        setFocusRevision((value) => value + 1);
    }, []);

    useEffect(() => {
        if (!pendingFocus.current) return;
        // Puck projects newly selected/inserted content in its own effect. Focus after
        // that projection has mounted, rather than falling back to the slide button.
        const frame = requestAnimationFrame(() => {
            // This effect owns one cancellable frame; only its completion clears the pending request.
            // Read the latest request here so rapid selections never restore an older focus target.
            const pending = pendingFocus.current as NonNullable<typeof pendingFocus.current>;
            const target = pendingFocusTarget(pending, canvas.current, inspectorTarget, treeTarget);
            const fallback = rootBreadcrumb.current;
            (target ?? fallback)?.focus();
            pendingFocus.current = null;
        });
        return () => cancelAnimationFrame(frame);
    }, [data, selectedId, inlineId, treeTarget, inspectorTarget, focusRevision]);

    const closeInline = useCallback(() => {
        requestFocus(inlineId, 'outline');
        setInlineId('');
    }, [inlineId, requestFocus, setInlineId]);

    useEffect(() => {
        if (!editing || tab !== 'Canvas') setInlineId('');
    }, [editing, tab, setInlineId]);
    const startInline = (id: string) => {
        const block = data.content.find((item) => item.props.id === id);
        if (!block || !('text' in block.props) || (isBootstrapBlock(block) && !isBootstrapInlineTextBlock(block))) return;
        revealAncestors(layoutAncestorIds(block, data.content));
        setSelectedId(id);
        setInlineId(id);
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
    const [localCanvasWidth, setLocalCanvasWidth] = useState<LessonViewport>('full');
    const canvasWidth = onViewportChange ? (previewViewport ?? 'full') : (!editing && previewViewport ? previewViewport : localCanvasWidth);
    const setCanvasWidth = onViewportChange ?? setLocalCanvasWidth;
    useCanvasOverflow(
        canvas,
        data.content,
        editing && tab === 'Canvas',
        canvasWidth,
        onOverflowChange,
    );
    const selectBlock = (id: string) => {
        const block = data.content.find(item => item.props.id === id);
        if (block) revealAncestors(layoutAncestorIds(block, data.content));
        revealCanvasSelection(id);
        if (inlineId) setInlineId('');
        setSelectedId(id);
        setTab('Canvas');
    };
    useEffect(() => {
        if (issueTarget) {
            setInlineId(issueTarget.field === 'Text' ? issueTarget.id : '');
            setSelectedId(issueTarget.id);
            setTab('Canvas');
        }
    }, [issueTarget, setInlineId, setSelectedId]);
    useEffect(() => {
        if (selectedId !== issueTarget?.id || !inspectorTarget) return;
        const focus = () => {
            if (issueTarget.field === 'Text') {
                canvas.current
                    ?.querySelector<HTMLElement>(
                        '.content-inline-editor textarea, .content-inline-editor [contenteditable="true"]',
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
                    remaining.length - 1,
                )
            ];
        if (!onChange({ ...data, content: removeBlockFamily(data.content, id) }, 'Component deleted')) return;
        focusBlock(next?.props.id ?? '');
        setMoveAnnouncement('Component deleted. Undo is available.');
    };
    const duplicateBlock = (id: string) => {
        const family = blockFamily(data.content, id);
        if (!family.length || data.content.length + family.length > 100) return;
        const duplicated = duplicateBlockFamily(data.content, id);
        if (!duplicated || !onChange({ ...data, content: duplicated.content }, 'Component duplicated')) return;
        focusBlock(duplicated.selectedId);
        setMoveAnnouncement('Component duplicated.');
    };
    const editSelection = (block: SlideBlock) => {
        const id = block.props.id;
        if (isBootstrapBlock(block) ? isBootstrapInlineTextBlock(block) : 'text' in block.props) startInline(id);
        else {
            selectBlock(id);
            requestFocus(id, block.type === 'Image' ? 'tools' : 'inspector');
        }
    };
    const selectionKey = (event: KeyboardEvent<HTMLElement>, id: string) => {
        if (isContentEditingTarget(event.target)) return;
        const command = contentEditingCommand(data.content, visibleBlocks, collapsedBlocks, id, event);
        if (!command) return;
        consumeSelectionEvent(event);
        switch (command.kind) {
            case 'select': focusBlock(command.id); break;
            case 'expand': case 'collapse': toggleBranch(command.id); break;
            case 'move': moveBlockBy(command.id, command.offset); break;
            case 'duplicate': duplicateBlock(command.id); break;
            case 'delete': deleteBlock(command.id); break;
            case 'edit': editSelection(command.block); break;
        }
    };
    const [guideOwnerId, setGuideOwnerId] = useState<string | null>(null);
    const closeAdd = () => { setGuideOwnerId(null); onCloseAdd(); };
    const [json, setJson] = useState('');
    const [error, setError] = useState('');
    const onChange = useCallback(
        (next: PuckSlideData, label?: string, group?: string, validationMessage?: string) => {
            if (!editing) return false;
            const validation = validateSlideContent(next);
            if (!validation.success) {
                setError(validationMessage ?? parseFailureMessage(validation.error));
                return false;
            }
            setError('');
            onDocumentChange(next, label, group);
            return true;
        },
        [editing, onDocumentChange],
    );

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
    const selectionPath = layoutSelectionPath(selected, data.content);
    const updateBlockText = useCallback(
        (id: string, text: string) => {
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
                        : block,
                ),
            });
            if (result.success) onChange(result.data, 'Text edited', `${id}:text`);
        },
        [data, onChange],
    );
    const updateSelectedProperties = (selected: SlideBlock, patch: Readonly<Record<string, BootstrapPropertyValue>>) => {
        const result = zPuckSlideContentInput.safeParse({
            ...data,
            content: data.content.map((block) =>
                block === selected ? { ...block, props: { ...block.props, ...patch } } : block,
            ),
        });
        if (result.success) {
            onChange(result.data, 'Properties edited', `${selected.props.id}:${Object.keys(patch).sort(propertyKeyOrder).join(',')}`,
                'This property would create an invalid component relationship.');
        } else setError(`Check ${Object.keys(patch).join(', ')}: ${parseFailureMessage(result.error)}`);
    };
    const updateContainer = (patch: Partial<NonNullable<SlideRootProps['container']>>) => {
        const container = {
            fluid: true,
            padding: 3,
            background: 'transparent' as const,
            ...data.root.props?.container,
            ...patch,
        };
        onChange({ ...data, root: { ...data.root, props: { ...data.root.props, container } } }, 'Properties edited', `${slideId}:container:${Object.keys(patch).sort(propertyKeyOrder).join(',')}`);
    };
    const insertionPath = guideOwnerId === null ? selectionPath
        : layoutSelectionPath(data.content.find(block => block.props.id === guideOwnerId), data.content);
    const insertionParent = (type: SlideBlock['type']) =>
        [...insertionPath]
            .reverse()
            .find((candidate) => slideContentPolicy.canContain(candidate.type, type));
    const canInsert = (type: SlideBlock['type']) => {
        const owner = insertionParent(type);
        if (!owner) return slideContentPolicy.canContain(undefined, type);
        return !(
            ['TableCaption', 'TableHead', 'TableFoot', 'Figcaption'].includes(type) &&
            data.content.some((item) => item.type === type && parentId(item) === owner.props.id)
        );
    };
    const addBootstrap = (type: BootstrapBlockType) => {
        const parent = insertionParent(type);
        // The sole caller is the owned picker button, enabled by canInsert with this same selection.
        const { block, additions } = createBootstrapFamily(type, parent, (id, parentId) => ({ type: 'Image', props: { ...IMAGE_DEFAULT_PROPS, id, parentId } }));
        if (data.content.length + additions.length > 100) {
            setError('A slide supports up to 100 components.');
            return;
        }
        const content = insertContentFamily(data.content, additions, parent, type);
        const next = { ...data, content };
        if (!onChange(next, 'Bootstrap component added')) return;
        selectBlock(block.props.id);
        closeAdd();
    };
    const addCore = (type: CoreBlockType | 'Simulator') => {
        if (type === 'Simulator') {
            updateSimulator({ visible: true });
            selectBlock('__simulator__');
        } else {
            const id = authoringUuid();
            const column = insertionParent(type);
            const block = createCoreBlock(type, id, column);
            onChange({ ...data, content: [...data.content, block] }, 'Component added');
            selectBlock(id);
        }
        closeAdd();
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
                            event.target.value,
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
                            event.target.value,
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
    const inlineContext = useMemo(
        () => ({ id: inlineId, change: updateBlockText, close: closeInline }),
        [inlineId, updateBlockText, closeInline],
    );
    const inspectImage = useCallback(() => {
        inspectorTarget
            ?.querySelector<HTMLInputElement>('input, textarea, select, [contenteditable="true"]')
            ?.focus();
    }, [inspectorTarget]);
    const toolsContext = { data, selectedId, change: onChange, inspectImage,
        addContent: (id: string) => { selectBlock(id); setGuideOwnerId(id); },
    };
    const authoringLayout = useMemo(() => ({ data, timeMs: 0, editing: true }), [data]);
    const simulatorSettingsPanel = (
        <EditorPanel fields={false} title={<>Simulator</>}>
            <div className="editor-panel-fields">{simulatorFields}</div>
        </EditorPanel>
    );
    return (
        <section
            className="slide-authoring"
            aria-label="Slide editor"
            data-active-tab={tab}
            data-editing={editing}
        >
            <output className="visually-hidden">{moveAnnouncement}</output>
            <Modal
                show={editing && (addOpen || guideOwnerId !== null)}
                restoreFocus={false}
                onExited={() => requestFocus(selectedId, 'outline')}
                onHide={closeAdd}
                aria-labelledby={addTitleId}
                size="lg"
                scrollable
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title id={addTitleId}>Add element</Modal.Title>
                </Modal.Header>
                <Modal.Body className="component-picker-body">
                    <p>Select an owning component to add its parts. Compound components include starter content.</p>
                    <ComponentPicker<CorePaletteType | BootstrapBlockType>
                        groups={[{ label: 'Lesson', types: CORE_COMPONENT_TYPES }, ...slideContentPolicy.groups]}
                        label={type => isCorePaletteType(type) ? type : slideContentPolicy.definition(type).label}
                        canInsert={type => isCorePaletteType(type) || canInsert(type)}
                        full={type => type !== 'Simulator' && data.content.length >= 100}
                        onInsert={type => { if (isCorePaletteType(type)) addCore(type); else addBootstrap(type); }} />
                </Modal.Body>
                <Modal.Footer>
                    <Button type="button" variant="secondary" onClick={closeAdd}>
                        Cancel
                    </Button>
                </Modal.Footer>
            </Modal>

            {treeTarget &&
                createPortal(
                    <ContentOutline visibleBlocks={visibleBlocks} orderedBlocks={orderedBlocks} blocks={data.content}
                        selected={selected} selectionPath={selectionPath} collapsedBlocks={collapsedBlocks}
                        componentLabel={componentLabel} toggleBranch={toggleBranch} selectionKey={selectionKey}
                        selectBlock={selectBlock} moveBlock={moveBlock} duplicateBlock={duplicateBlock} deleteBlock={deleteBlock}>
                            {data.root.props?.simulator?.visible && (
                                <div className={`editor-list-row${selectedId === '__simulator__' ? ' selected' : ''}`}>
                                    <button
                                        type="button"
                                        className="block-row editor-list-item"
                                        style={{ paddingLeft: '2rem' }}
                                        aria-label={`${data.content.length + 1}. Simulator`}
                                        title="Simulator"
                                        aria-pressed={selectedId === '__simulator__'}
                                        onClick={() => selectBlock('__simulator__')}
                                    >
                                        <span className="content-outline-icon"><ComponentPickerIcon type="Simulator" /></span>
                                        <span className="content-outline-selector text-truncate">Simulator</span>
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

                    </ContentOutline>,
                    treeTarget,
                )}
            <EditorTabs id={tabId} label="Slide editor views" items={EDITOR_TABS} value={tab} panelId={`${tabId}-panel`}
                onChange={name => {
                    if (name === 'Source') {
                        setJson(JSON.stringify(data, null, 2));
                    }
                    setError('');
                    setTab(name);
                }} />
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
                                <EditorPanel fields={false} title={<>Slide properties</>}>
                                    <div className="editor-panel-fields">
                                        <EditorContainerFields title="Slide" name={<PuckPropertyField<string>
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
                                        />}
                                            width={data.root.props?.container?.fluid === false ? 'fixed' : typeof data.root.props?.container?.fluid === 'string' ? data.root.props.container.fluid : 'fluid'}
                                            padding={data.root.props?.container?.padding ?? 3} background={data.root.props?.container?.background ?? 'transparent'}
                                            onWidth={value => updateContainer({ fluid: editorContainerFluid(value) })}
                                            onPadding={padding => updateContainer({ padding })} onBackground={background => updateContainer({ background })} />
                                    </div>
                                </EditorPanel>
                            )}
                            {settings && (
                                <EditorPanel fields={false} title={<>Slide timing and transition</>}>
                                    <div className="editor-panel-fields">{settings}</div>
                                </EditorPanel>
                            )}
                            {selectedId === '__simulator__' && (
                                <>
                                    {simulatorSettingsPanel}
                                    <div ref={simulatorEventsRef} />
                                </>
                            )}
                            {selected && isBootstrapBlock(selected) && (
                                <EditorPanel fields={false} title={<>{bootstrapBlockDefinition(selected.type).label}</>}>
                                    <div className="editor-panel-fields">
                                        {selected.type === "Image" && <ImageAssetPicker hasImage={Boolean(selected.props.src)} onSelect={src => updateSelectedProperties(selected, {src})} />}
                                        <BootstrapProperties
                                            actions={slideActions}
                                            properties={slideContentPolicy.definition(selected.type).properties}
                                            acceptsValue={(name, value) => zPuckSlideContentInput.safeParse({
                                                ...data, content: [{ ...selected, props: { ...selected.props, [name]: value } }],
                                            }).success}
                                            blocks={data.content}
                                            onBlocksChange={(content, label) => {
                                                onChange({ ...data, content: [...content] }, label);
                                            }}
                                            block={selected}
                                            onChange={patch => updateSelectedProperties(selected, patch)}
                                        />
                                    </div>
                                </EditorPanel>
                            )}
                            {selected && !isBootstrapBlock(selected) && (
                                <EditorPanel fields={false} title={<>{selected.type}</>}>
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
                                        <details>
                                            <summary>Appearance and spacing</summary>
                                            <BootstrapProperties
                                            actions={slideActions}
                                            acceptsValue={(name, value) => zPuckSlideContentInput.safeParse({
                                                ...data, content: [{ ...selected, props: { ...selected.props, [name]: value } }],
                                            }).success}
                                                block={selected}
                                                onChange={patch => updateSelectedProperties(selected, patch)}
                                            />
                                        </details>
                                        {(
                                                <>
                                                    {selected.type === 'Heading' && (
                                                        <Form.Label htmlFor={`${tabId}-field-4`}>
                                                            Heading level
                                                            <Form.Select
                                                                id={`${tabId}-field-4`}
                                                                aria-label="Heading level"
                                                                value={selected.props.level ?? 2}
                                                                onChange={(event) =>
                                                                    updateSelectedProperties(selected, { level: Number(event.target.value) })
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
                                                                updateSelectedProperties(selected, { alignment: event.target.value || null })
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
                                                                updateSelectedProperties(selected, { spacing: event.target.value || null })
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
                                                                    updateSelectedProperties(selected, { variant: event.target.value || null })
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
                                            <fieldset>
                                                <legend className="h6">Callout timing</legend>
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
                                                                                                      value,
                                                                                                  ),
                                                                                              ),
                                                                                      },
                                                                                  }
                                                                                : block,
                                                                    ),
                                                                });
                                                            }}
                                                        />
                                                    ))}
                                            </fieldset>
                                        )}
                                    </div>
                                </EditorPanel>
                            )}
                        </aside>,
                        inspectorTarget,
                    )}
                {tab === 'Settings' && (
                    <div
                        className="editor-tab-content"
                        role="tabpanel"
                        id={`${tabId}-panel`}
                        aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                    >
                        <EditorCanvasSettings fallbackWidth={<ViewportSelect label="Canvas width" value={canvasWidth} onChange={setCanvasWidth} />} />
                        <section className="slide-editor-properties">
                        <h3 className="h6">Lesson settings</h3>
                        <fieldset disabled={!editing} className="border-0 p-0 m-0">{properties}</fieldset>
                        <section aria-label="Lesson narration">
                            <p className="small text-muted">Narration reads the slide content. Voice and narration preferences apply to the lesson; slide duration is set in the inspector.</p>
                            <div ref={narrationSettingsRef} />
                        </section>
                        </section>
                    </div>
                )}
                {tab === 'Source' && (
                    <div
                        className="slide-editor-source json-editor-embedded-in-panel"
                        role="tabpanel"
                        id={`${tabId}-panel`}
                        aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                    >
                        {jsonEditor ?? (
                            <>
                                <Form.Label htmlFor={`${tabId}-field-8`}>
                                    Slide JSON
                                    <Form.Control
                                        id={`${tabId}-field-8`}
                                        as="textarea"
                                        rows={20}
                                        value={json}
                                        disabled={!editing}
                                        onChange={(event) => setJson(event.target.value)}
                                    />
                                </Form.Label>
                                <Button
                                    variant="primary"
                                    type="button"
                                    disabled={!editing}
                                    onClick={() => {
                                        try {
                                            const result = zPuckSlideContentInput.safeParse(
                                                JSON.parse(json),
                                            );
                                            if (!result.success)
                                                throw new Error(
                                                    'Slide JSON must match the lesson slide content schema.',
                                                );
                                            if (onChange(result.data, 'JSON changed')) setError('');
                                        } catch {
                                            setError('Invalid slide JSON. Your slide was kept.');
                                        }
                                    }}
                                >
                                    Apply JSON
                                </Button>
                                {error && <p role="alert">{error}</p>}
                            </>
                        )}
                    </div>
                )}
                {!editing && onViewportChange && <EditorCanvasSettings fallbackWidth={<ViewportSelect label="Canvas width" value={canvasWidth} onChange={setCanvasWidth} />} />}
                <EditorStatusBar>{(editing || onViewportChange) && <EditorCanvasToolbar rootButtonRef={rootBreadcrumb} readOnly={!editing} title={data.root.props?.title || 'Slide'} selectedId={selectedId} onSelect={selectBlock}
                                path={[...selectionPath.map(block => ({ id: block.props.id, type: block.type, label: componentLabel(block) })), ...(selectedId === '__simulator__' ? [{ id: '__simulator__', type: 'Simulator', label: 'Simulator' }] : [])]}
                                viewport={null}
                                actions={<>{editing && selected && onCopyBlock && <Button type="button" size="sm" variant="outline-secondary" aria-label="Copy to slide…" title="Copy to slide…" onClick={() => onCopyBlock(selected.props.id)}><EditorActionIcon action="duplicate" /></Button>}
                                    <ContentKeyboardHelp><p>On a column divider, use Left/Right to resize adjacent columns.</p></ContentKeyboardHelp></>} />}</EditorStatusBar>
                {tab === 'Canvas' && (
                    <div
                        className="slide-editor-layout"
                        role="tabpanel"
                        id={`${tabId}-panel`}
                        aria-labelledby={`${tabId}-${EDITOR_TABS.indexOf(tab)}`}
                    >
                        <EditorCanvasScroll viewport={canvasWidth} className="lesson-canvas-scroll" role="region" aria-label="Slide canvas scrolling">
                            <fieldset
                                {...canvasThemeAttributes}
                                className="lesson-slide lesson-slide-with-device slide-editor-canvas content-authoring-canvas"
                                data-editing={editing}
                                style={{
                                    width: viewportWidth(canvasWidth),
                                }}
                                data-viewport={canvasWidth}
                                data-transition={transition}
                                ref={canvas}
                                aria-label="Slide canvas"
                                onDoubleClickCapture={(event) => {
                                    if (
                                        !editing ||
                                        !(event.target instanceof Element) ||
                                        isCanvasInteractionTarget(event.target)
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
                                    if (event.target instanceof Element && event.target.closest('[role="tab"], .accordion-button')) return;
                                    if (
                                        !(event.target instanceof Element) ||
                                        isCanvasInteractionTarget(event.target)
                                    )
                                        return;
                                    const id = canvasBlockId(event.target);
                                    if (id && editing) selectionKey(event, id);
                                }}
                                onClickCapture={(event) => {
                                    const node = event.target;
                                    if (node instanceof Element && editing && node.closest('[role="tab"], .accordion-button')) {
                                        const owner = node.closest('.accordion-button') ? node.closest('.accordion') : node.closest('[role="tablist"]');
                                        selectBlock(canvasBlockId(owner) ?? ''); return;
                                    }
                                    if (
                                        node instanceof Element &&
                                        !isCanvasPointerInteractionTarget(node)
                                    ) {
                                        const id = canvasBlockId(node);
                                        if (id && editing) {
                                            revealCanvasSelection(id);
                                            event.stopPropagation();
                                            if (node.closest('a')) event.preventDefault();
                                            const block = data.content.find(item => item.props.id === id);
                                            if (block && (isBootstrapBlock(block) ? isBootstrapInlineTextBlock(block) : 'text' in block.props)) startInline(id);
                                            else selectBlock(id);
                                        }
                                    }
                                }}
                            >
                                {editing ? (
                                    <CanvasInlineContext.Provider value={inlineContext}>
                                        <CanvasToolsContext.Provider value={toolsContext}>
                                            <LayoutData.Provider value={authoringLayout}>
                                                <SlideInteractionProvider
                                                    authoring
                                                    selectedId={selectedId}
                                                    blocks={data.content}
                                                >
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
                            </fieldset>
                        </EditorCanvasScroll>
                    </div>
                )}
            </div>
        </section>
    );
}
