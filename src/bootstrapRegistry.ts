import { responsiveStackProperties } from "./responsiveLayout";
import { appearanceProperties } from "./slideAppearance";
import { canContainSlideBlock } from "./slideDocument";
import type { PuckSlideContentInput } from "./contracts/types.gen";

const INTERACTIVE_TYPES = [
    "Group",
    "Ratio",
    "Accordion",
    "AccordionItem",
    "Tabs",
    "Tab",
    "Button",
    "ButtonGroup",
    "Reveal",
    "Tooltip",
    "Popover",
    "Carousel",
    "CarouselItem",
    "Progress",
    "Modal",
    "Offcanvas",
    "Dropdown",
    "DropdownItem",
    "Toast",
    "PracticeInput",
    "PracticeSelect",
    "PracticeCheck",
    "PracticeRange",
    "Breadcrumb",
    "BreadcrumbItem",
    "Video",
    "Audio",
    "Embed",
] as const;
const CONTENT_TYPES = [
    "Stack",
    "Divider",
    "Alert",
    "ContentList",
    "ContentListItem",
    "DescriptionList",
    "DescriptionTerm",
    "DescriptionDetails",
] as const;
const LAYOUT_TYPES = ["Container", "Text", "Figure", "Blockquote", "Figcaption", "Cite"] as const;
const TABLE_TYPES = [
    "Table",
    "TableHead",
    "TableBody",
    "TableFoot",
    "TableRow",
    "TableHeader",
    "TableCell",
    "TableCaption",
] as const;
const INDICATOR_TYPES = ["Indicator", "Badge", "ListGroup", "ListGroupItem"] as const;
const CARD_TYPES = [
    "Card",
    "CardHeader",
    "CardBody",
    "CardFooter",
    "CardTitle",
    "CardSubtitle",
    "CardText",
    "CardLink",
    "CardImage",
    "CardImageOverlay",
    "CardGroup",
] as const;
export const BOOTSTRAP_BLOCK_TYPES = [
    ...INTERACTIVE_TYPES,
    ...CONTENT_TYPES,
    ...LAYOUT_TYPES,
    ...TABLE_TYPES,
    ...INDICATOR_TYPES,
    ...CARD_TYPES,
] as const;
export type BootstrapBlockType = (typeof BOOTSTRAP_BLOCK_TYPES)[number];
type SlideBlock = PuckSlideContentInput["content"][number];
export type BootstrapBlock = Extract<SlideBlock, { type: BootstrapBlockType }>;
export type BootstrapPropertyValue =
    | string
    | number
    | boolean
    | null
    | readonly Readonly<{ value: string; label: string; disabled?: boolean }>[];
export type BootstrapPropertyDefinition = Readonly<{
    name: string;
    label: string;
    kind: "text" | "number" | "select" | "boolean" | "richText";
    options?: readonly Readonly<{ label: string; value: string }>[];
    min?: number;
    max?: number;
    step?: number;
}>;
const TYPES: ReadonlySet<string> = new Set(BOOTSTRAP_BLOCK_TYPES);
export function isBootstrapBlock(block: SlideBlock): block is BootstrapBlock {
    return TYPES.has(block.type);
}
export function isBootstrapBlockType(type: string): type is BootstrapBlockType {
    return TYPES.has(type);
}
export const bootstrapBlockGroups = [
    {
        label: "Interactive content",
        types: INTERACTIVE_TYPES,
    },
    {
        label: "Slide content",
        types: CONTENT_TYPES,
    },
    {
        label: "Layout and text",
        types: LAYOUT_TYPES,
    },
    {
        label: "Tables",
        types: TABLE_TYPES,
    },
    {
        label: "Indicators and lists",
        types: INDICATOR_TYPES,
    },
    {
        label: "Cards",
        types: CARD_TYPES,
    },
] as const;
const LABELS: Record<BootstrapBlockType, string> = {
    Group: "Group",
    Ratio: "Ratio",
    Accordion: "Accordion",
    AccordionItem: "Accordion item",
    Tabs: "Tabs",
    Tab: "Tab",
    Button: "Button",
    ButtonGroup: "Button group",
    Reveal: "Reveal",
    Tooltip: "Tooltip",
    Popover: "Popover",
    Carousel: "Carousel",
    CarouselItem: "Carousel item",
    Progress: "Progress",
    Modal: "Modal",
    Offcanvas: "Offcanvas",
    Dropdown: "Dropdown",
    DropdownItem: "Dropdown item",
    Toast: "Toast",
    PracticeInput: "Practice input",
    PracticeSelect: "Practice select",
    PracticeCheck: "Practice check",
    PracticeRange: "Practice range",
    Breadcrumb: "Breadcrumb",
    BreadcrumbItem: "Breadcrumb item",
    Video: "Video",
    Audio: "Audio",
    Embed: "Embed",

    Stack: "Stack",
    Divider: "Divider",
    Alert: "Alert",
    ContentList: "List",
    ContentListItem: "List item",
    DescriptionList: "Description list",
    DescriptionTerm: "Term",
    DescriptionDetails: "Definition",
    Container: "Container",
    Text: "Text",
    Figure: "Figure",
    Blockquote: "Blockquote",
    Figcaption: "Figure caption",
    Cite: "Citation",
    Table: "Table",
    TableHead: "Table head",
    TableBody: "Table body",
    TableFoot: "Table foot",
    TableRow: "Table row",
    TableHeader: "Table header cell",
    TableCell: "Table cell",
    TableCaption: "Table caption",
    Indicator: "Indicator",
    Badge: "Badge",
    ListGroup: "List group",
    ListGroupItem: "List item",
    Card: "Card",
    CardHeader: "Card header",
    CardBody: "Card body",
    CardFooter: "Card footer",
    CardTitle: "Card title",
    CardSubtitle: "Card subtitle",
    CardText: "Card text",
    CardLink: "Card link",
    CardImage: "Card image",
    CardImageOverlay: "Card image overlay",
    CardGroup: "Card group",
};
export const SLIDE_BLOCK_TYPES: readonly SlideBlock["type"][] = [
    "Heading",
    "Paragraph",
    "Callout",
    "Image",
    "Row",
    "Column",
    ...BOOTSTRAP_BLOCK_TYPES,
];
const options = (values: readonly string[]) => values.map((value) => ({ label: value, value }));
const variants = [
    "primary",
    "secondary",
    "success",
    "info",
    "warning",
    "danger",
    "light",
    "dark",
] as const;
function property(
    name: string,
    label: string,
    kind: BootstrapPropertyDefinition["kind"],
): BootstrapPropertyDefinition {
    return { name, label, kind };
}
function selectProperty(
    name: string,
    label: string,
    values: readonly string[],
): BootstrapPropertyDefinition {
    return { name, label, kind: "select", options: options(values) };
}
const fields = {
    alignment: selectProperty("alignment", "Alignment", ["start", "center", "end"]),
    spacing: selectProperty("spacing", "Spacing", ["compact", "normal", "relaxed"]),
    richText: property("text", "Text", "richText"),
    groupElement: selectProperty("element", "Element", ["div", "section", "article", "aside"]),
    aspectRatio: selectProperty("aspectRatio", "Aspect ratio", ["1x1", "4x3", "16x9", "21x9"]),
    alwaysOpen: property("alwaysOpen", "Always open", "boolean"),
    flush: property("flush", "Flush", "boolean"),
    defaultActiveKey: property("defaultActiveKey", "Default active key", "text"),
    eventKey: property("eventKey", "Event key", "text"),
    title: property("title", "Title", "text"),
    tabsVariant: selectProperty("variant", "Variant", ["tabs", "pills", "underline"]),
    fill: property("fill", "Fill", "boolean"),
    justify: property("justify", "Justify", "boolean"),
    disabled: property("disabled", "Disabled", "boolean"),
    text: property("text", "Text", "text"),
    buttonVariant: selectProperty("variant", "Variant", [
        "primary",
        "secondary",
        "success",
        "danger",
        "warning",
        "info",
        "light",
        "dark",
    ]),
    size: selectProperty("size", "Size", ["sm", "lg"]),
    outline: property("outline", "Outline", "boolean"),
    action: selectProperty("action", "Action", [
        "none",
        "link",
        "toggle",
        "show",
        "hide",
        "select-tab",
        "next-slide",
        "previous-slide",
    ]),
    targetId: property("targetId", "Target id", "text"),
    targetKey: property("targetKey", "Target key", "text"),
    href: property("href", "Href", "text"),
    newWindow: property("newWindow", "New window", "boolean"),
    vertical: property("vertical", "Vertical", "boolean"),
    defaultOpen: property("defaultOpen", "Default open", "boolean"),
    overlayPlacement: selectProperty("placement", "Placement", ["top", "bottom", "start", "end"]),
    controls: property("controls", "Controls", "boolean"),
    indicators: property("indicators", "Indicators", "boolean"),
    fade: property("fade", "Fade", "boolean"),
    interval: property("interval", "Interval", "number"),
    caption: property("caption", "Caption", "text"),
    value: property("value", "Value", "number"),
    min: property("min", "Min", "number"),
    max: property("max", "Max", "number"),
    label: property("label", "Label", "text"),
    variantText: property("variant", "Variant", "text"),
    striped: property("striped", "Striped", "boolean"),
    animated: property("animated", "Animated", "boolean"),
    modalSize: selectProperty("size", "Size", ["sm", "lg", "xl", "fullscreen"]),
    centered: property("centered", "Centered", "boolean"),
    scrollable: property("scrollable", "Scrollable", "boolean"),
    closeButton: property("closeButton", "Close button", "boolean"),
    offcanvasPlacement: selectProperty("placement", "Placement", ["start", "end", "top", "bottom"]),
    backdrop: property("backdrop", "Backdrop", "boolean"),
    autohide: property("autohide", "Autohide", "boolean"),
    delay: property("delay", "Delay", "number"),
    inputType: selectProperty("type", "Type", ["text", "email", "number", "textarea"]),
    placeholder: property("placeholder", "Placeholder", "text"),
    defaultText: property("defaultValue", "Default value", "text"),
    required: property("required", "Required", "boolean"),
    checkType: selectProperty("type", "Type", ["checkbox", "switch", "radio"]),
    defaultChecked: property("defaultChecked", "Default checked", "boolean"),
    name: property("name", "Name", "text"),
    step: property("step", "Step", "number"),
    defaultNumber: property("defaultValue", "Default value", "number"),
    active: property("active", "Active", "boolean"),
    captionsSrc: property("captionsSrc", "Captions VTT URL", "text"),
    captionsLanguage: property("captionsLanguage", "Captions language", "text"),
    captionsLabel: property("captionsLabel", "Captions label", "text"),
    src: property("src", "Src", "text"),
    poster: property("poster", "Poster", "text"),
    autoPlay: property("autoPlay", "Auto play", "boolean"),
    muted: property("muted", "Muted", "boolean"),
    loop: property("loop", "Loop", "boolean"),
    allowFullScreen: property("allowFullScreen", "Allow full screen", "boolean"),
    direction: selectProperty("direction", "Direction", ["horizontal", "vertical"]),
    distribution: selectProperty("justify", "Horizontal distribution", [
        "start",
        "center",
        "end",
        "between",
        "around",
        "evenly",
    ]),
    align: selectProperty("align", "Item alignment", ["start", "center", "end", "stretch"]),
    wrap: property("wrap", "Wrap items", "boolean"),
    dismissible: property("dismissible", "Dismissible", "boolean"),
    variant: selectProperty("variant", "Variant", variants),
    fluid: property("fluid", "Full width", "boolean"),
    textElement: selectProperty("element", "Text element", [
        "p",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "div",
        "span",
        "lead",
    ]),
    tableVariant: selectProperty("variant", "Table variant", variants),
    responsiveBreakpoint: selectProperty("responsiveBreakpoint", "Responsive below", [
        "sm",
        "md",
        "lg",
        "xl",
        "xxl",
    ]),
    scope: selectProperty("scope", "Header scope", ["col", "row", "colgroup", "rowgroup"]),
    pill: property("pill", "Pill shape", "boolean"),
    inlineElement: selectProperty("element", "Element", ["span", "div"]),
    horizontal: property("horizontal", "Horizontal", "boolean"),
    horizontalBreakpoint: selectProperty("horizontalBreakpoint", "Horizontal from breakpoint", [
        "sm",
        "md",
        "lg",
        "xl",
        "xxl",
    ]),
    numbered: property("numbered", "Numbered list", "boolean"),
    flushEdges: property("flush", "Flush edges", "boolean"),
    itemVariant: selectProperty("variant", "Item variant", variants),
    headingElement: selectProperty("element", "Heading element", [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
    ]),
    linkText: property("text", "Link text", "text"),
    linkUrl: property("href", "Link URL", "text"),
    objectFit: selectProperty("objectFit", "Image fit", [
        "contain",
        "cover",
        "fill",
        "scale-down",
        "none",
    ]),
    thumbnail: property("thumbnail", "Thumbnail border", "boolean"),
    imageUrl: property("src", "Image URL", "text"),
    alt: property("alt", "Alternative text", "text"),
    position: selectProperty("position", "Position", ["top", "bottom"]),
} as const;
const common: readonly BootstrapPropertyDefinition[] = [fields.alignment, fields.spacing];
const inline: readonly BootstrapPropertyDefinition[] = [fields.richText];
function properties(type: BootstrapBlockType): readonly BootstrapPropertyDefinition[] {
    switch (type) {
        case "Group":
            return [fields.groupElement];
        case "Ratio":
            return [fields.aspectRatio];
        case "Accordion":
            return [fields.alwaysOpen, fields.flush, fields.defaultActiveKey];
        case "AccordionItem":
            return [fields.eventKey, fields.title];
        case "Tabs":
            return [fields.defaultActiveKey, fields.tabsVariant, fields.fill, fields.justify];
        case "Tab":
            return [fields.eventKey, fields.title, fields.disabled];
        case "Button":
        case "DropdownItem":
            return [
                fields.text,
                fields.buttonVariant,
                fields.size,
                fields.outline,
                fields.disabled,
                fields.action,
                fields.targetId,
                fields.targetKey,
                fields.href,
                fields.newWindow,
            ];
        case "ButtonGroup":
            return [fields.vertical, fields.size];
        case "Reveal":
            return [fields.defaultOpen];
        case "Tooltip":
            return [fields.text, fields.overlayPlacement];
        case "Popover":
            return [fields.title, fields.text, fields.overlayPlacement];
        case "Carousel":
            return [
                fields.controls,
                fields.indicators,
                fields.fade,
                fields.interval,
                fields.defaultActiveKey,
            ];
        case "CarouselItem":
            return [fields.eventKey, fields.title, fields.caption];
        case "Progress":
            return [
                fields.value,
                fields.min,
                fields.max,
                fields.label,
                fields.variantText,
                fields.striped,
                fields.animated,
            ];
        case "Modal":
            return [
                fields.title,
                fields.defaultOpen,
                fields.modalSize,
                fields.centered,
                fields.scrollable,
                fields.closeButton,
            ];
        case "Offcanvas":
            return [
                fields.title,
                fields.defaultOpen,
                fields.offcanvasPlacement,
                fields.backdrop,
                fields.closeButton,
            ];
        case "Dropdown":
            return [fields.text, fields.variantText];
        case "Toast":
            return [fields.title, fields.defaultOpen, fields.autohide, fields.delay];
        case "PracticeInput":
            return [
                fields.label,
                fields.inputType,
                fields.placeholder,
                fields.defaultText,
                fields.required,
                fields.disabled,
            ];
        case "PracticeSelect":
            return [fields.label, fields.defaultText, fields.required, fields.disabled];
        case "PracticeCheck":
            return [
                fields.label,
                fields.checkType,
                fields.defaultChecked,
                fields.disabled,
                fields.name,
            ];
        case "PracticeRange":
            return [
                fields.label,
                fields.min,
                fields.max,
                fields.step,
                fields.defaultNumber,
                fields.disabled,
            ];
        case "Breadcrumb":
            return [];
        case "BreadcrumbItem":
            return [fields.text, fields.href, fields.active];
        case "Video":
        case "Audio":
            return [
                fields.captionsSrc,
                fields.captionsLanguage,
                fields.captionsLabel,
                fields.src,
                ...(type === "Video" ? [fields.poster] : []),
                fields.controls,
                fields.autoPlay,
                fields.muted,
                fields.loop,
            ];
        case "Embed":
            return [fields.src, fields.title, fields.allowFullScreen];

        case "Stack":
            return [
                ...responsiveStackProperties,
                fields.direction,
                {
                    name: "gap",
                    label: "Gap",
                    kind: "number",
                    min: 0,
                    max: 5,
                    step: 1,
                },
                fields.distribution,
                fields.align,
                fields.wrap,
            ];
        case "Divider":
            return [fields.direction];
        case "Alert":
            return [fields.dismissible, fields.variant];
        case "ContentList":
            return ["ordered", "unstyled", "inline"].map((name) => ({
                name,
                label: name[0]?.toUpperCase() + name.slice(1),
                kind: "boolean",
            }));
        case "Container":
            return [
                fields.fluid,
                {
                    name: "padding",
                    label: "Padding",
                    kind: "number",
                    min: 0,
                    max: 5,
                    step: 1,
                },
            ];
        case "Text":
            return [...inline, fields.textElement];
        case "Table":
            return [
                ...[
                    "striped",
                    "bordered",
                    "hover",
                    "responsive",
                    "compact",
                    "borderless",
                    "stripedColumns",
                    "captionTop",
                ].map((name): BootstrapPropertyDefinition => ({
                    name,
                    label: name[0]?.toUpperCase() + name.slice(1),
                    kind: "boolean",
                })),
                fields.tableVariant,
                fields.responsiveBreakpoint,
            ];
        case "TableHeader":
            return [fields.scope, ...properties("TableCell")];
        case "TableCell":
            return [
                {
                    name: "colSpan",
                    label: "Column span",
                    kind: "number",
                    min: 1,
                    max: 12,
                    step: 1,
                },
                {
                    name: "rowSpan",
                    label: "Row span",
                    kind: "number",
                    min: 1,
                    max: 100,
                    step: 1,
                },
            ];
        case "Badge":
        case "Indicator":
            return [fields.text, fields.variant, fields.pill, fields.inlineElement];
        case "ListGroup":
            return [
                fields.horizontal,
                fields.horizontalBreakpoint,
                fields.numbered,
                fields.flushEdges,
            ];
        case "ListGroupItem":
            return [fields.itemVariant, fields.active, fields.disabled];
        case "CardTitle":
        case "CardSubtitle":
            return [...inline, fields.headingElement];
        case "CardText":
            return inline;
        case "CardLink":
            return [fields.linkText, fields.linkUrl];
        case "CardImage":
            return [
                fields.objectFit,
                fields.aspectRatio,
                fields.thumbnail,
                fields.imageUrl,
                fields.alt,
                fields.position,
            ];
        default:
            return [];
    }
}
export function bootstrapBlockDefinition(type: BootstrapBlockType) {
    return {
        type,
        label: LABELS[type],
        allowedChildren: SLIDE_BLOCK_TYPES.filter((child) => canContainSlideBlock(type, child)),
        properties: [...properties(type), ...common, ...appearanceProperties],
    };
}
export function bootstrapPropertyValue(
    block: { props: { id: string } },
    name: string,
): string | number | boolean | null {
    const value = Object.entries(block.props).find(([key]) => key === name)?.[1];
    return typeof value === "string" || typeof value === "number" || typeof value === "boolean"
        ? value
        : null;
}
export function createBootstrapBlock(
    type: BootstrapBlockType,
    id: string,
    parentId?: string,
): BootstrapBlock {
    const props = { id, ...(parentId ? { parentId } : {}) };
    switch (type) {
        case "Group":
            return { type, props: { ...props, element: "div" } };
        case "Ratio":
            return { type, props: { ...props, aspectRatio: "16x9" } };
        case "Accordion":
            return {
                type,
                props: {
                    ...props,
                    alwaysOpen: false,
                    flush: false,
                    defaultActiveKey: "",
                },
            };
        case "AccordionItem":
            return {
                type,
                props: { ...props, eventKey: id, title: "Section" },
            };
        case "Tabs":
            return {
                type,
                props: {
                    ...props,
                    defaultActiveKey: "",
                    variant: "tabs",
                    fill: false,
                    justify: false,
                },
            };
        case "Tab":
            return {
                type,
                props: {
                    ...props,
                    eventKey: id,
                    title: "Tab",
                    disabled: false,
                },
            };
        case "Button":
            return {
                type,
                props: {
                    ...props,
                    text: "Button",
                    variant: "primary",
                    outline: false,
                    disabled: false,
                    action: "none",
                    newWindow: false,
                },
            };
        case "ButtonGroup":
            return {
                type,
                props: { ...props, vertical: false, ariaLabel: "Button group" },
            };
        case "Reveal":
            return { type, props: { ...props, defaultOpen: false } };
        case "Tooltip":
            return {
                type,
                props: { ...props, text: "More information", placement: "top" },
            };
        case "Popover":
            return {
                type,
                props: {
                    ...props,
                    title: "More information",
                    text: "Details",
                    placement: "end",
                },
            };
        case "Carousel":
            return {
                type,
                props: {
                    ...props,
                    controls: true,
                    indicators: true,
                    fade: false,
                    interval: 0,
                    defaultActiveKey: "",
                },
            };
        case "CarouselItem":
            return {
                type,
                props: { ...props, eventKey: id, title: "", caption: "" },
            };
        case "Progress":
            return {
                type,
                props: {
                    ...props,
                    value: 0,
                    min: 0,
                    max: 100,
                    label: "",
                    variant: "primary",
                    striped: false,
                    animated: false,
                },
            };
        case "Modal":
            return {
                type,
                props: {
                    ...props,
                    title: "Dialog",
                    defaultOpen: false,
                    size: "lg",
                    centered: true,
                    scrollable: true,
                    closeButton: true,
                },
            };
        case "Offcanvas":
            return {
                type,
                props: {
                    ...props,
                    title: "Details",
                    defaultOpen: false,
                    placement: "end",
                    backdrop: true,
                    closeButton: true,
                },
            };
        case "Dropdown":
            return {
                type,
                props: { ...props, text: "Options", variant: "secondary" },
            };
        case "DropdownItem":
            return {
                type,
                props: {
                    ...props,
                    text: "Option",
                    variant: "primary",
                    outline: false,
                    disabled: false,
                    action: "none",
                    newWindow: false,
                },
            };
        case "Toast":
            return {
                type,
                props: {
                    ...props,
                    title: "Notification",
                    defaultOpen: true,
                    autohide: false,
                    delay: 5000,
                },
            };
        case "PracticeInput":
            return {
                type,
                props: {
                    ...props,
                    label: "Your response",
                    type: "text",
                    placeholder: "",
                    defaultValue: "",
                    required: false,
                    disabled: false,
                },
            };
        case "PracticeSelect":
            return {
                type,
                props: {
                    ...props,
                    label: "Choose an answer",
                    options: [],
                    defaultValue: "",
                    required: false,
                    disabled: false,
                },
            };
        case "PracticeCheck":
            return {
                type,
                props: {
                    ...props,
                    label: "Your choice",
                    type: "checkbox",
                    defaultChecked: false,
                    disabled: false,
                    name: "",
                },
            };
        case "PracticeRange":
            return {
                type,
                props: {
                    ...props,
                    label: "Your rating",
                    min: 0,
                    max: 100,
                    step: 1,
                    defaultValue: 50,
                    disabled: false,
                },
            };
        case "Breadcrumb":
            return { type, props: { ...props } };
        case "BreadcrumbItem":
            return {
                type,
                props: { ...props, text: "Location", active: false },
            };
        case "Video":
            return {
                type,
                props: {
                    ...props,
                    src: "",
                    poster: "",
                    captionsSrc: "",
                    captionsLanguage: "en",
                    captionsLabel: "Captions",
                    controls: true,
                    autoPlay: false,
                    muted: false,
                    loop: false,
                },
            };
        case "Audio":
            return {
                type,
                props: {
                    ...props,
                    captionsSrc: "",
                    captionsLanguage: "en",
                    captionsLabel: "Captions",
                    src: "",
                    controls: true,
                    autoPlay: false,
                    muted: false,
                    loop: false,
                },
            };
        case "Embed":
            return {
                type,
                props: {
                    ...props,
                    src: "",
                    title: "Embedded content",
                    allowFullScreen: true,
                },
            };

        case "Container":
            return { type, props: { ...props, fluid: false, padding: 3 } };
        case "Text":
            return {
                type,
                props: {
                    ...props,
                    text: "Text",
                    element: "p",
                    format: "plain",
                },
            };
        case "Table":
            return {
                type,
                props: {
                    ...props,
                    striped: false,
                    bordered: false,
                    hover: false,
                    responsive: true,
                },
            };
        case "Stack":
            return {
                type,
                props: {
                    ...props,
                    direction: "vertical",
                    gap: 3,
                    justify: "start",
                    align: "stretch",
                    wrap: true,
                },
            };
        case "Divider":
            return { type, props: { ...props, direction: "horizontal" } };
        case "Alert":
            return { type, props: { ...props, variant: "info" } };
        case "ContentList":
            return {
                type,
                props: {
                    ...props,
                    ordered: false,
                    unstyled: false,
                    inline: false,
                },
            };
        case "TableCell":
            return { type, props: { ...props, colSpan: 1, rowSpan: 1 } };
        case "TableHeader":
            return {
                type,
                props: { ...props, colSpan: 1, rowSpan: 1, scope: "col" },
            };
        case "Badge":
        case "Indicator":
            return {
                type,
                props: {
                    ...props,
                    text: "Label",
                    variant: "primary",
                    pill: false,
                    element: "span",
                },
            };
        case "ListGroup":
            return {
                type,
                props: {
                    ...props,
                    horizontal: false,
                    flush: false,
                    numbered: false,
                },
            };
        case "ListGroupItem":
            return {
                type,
                props: { ...props, active: false, disabled: false },
            };
        case "CardTitle":
            return {
                type,
                props: {
                    ...props,
                    text: "Card title",
                    element: "h5",
                    format: "plain",
                },
            };
        case "CardSubtitle":
            return {
                type,
                props: {
                    ...props,
                    text: "Card subtitle",
                    element: "h6",
                    format: "plain",
                },
            };
        case "CardText":
            return {
                type,
                props: { ...props, text: "Card text", format: "plain" },
            };
        case "CardLink":
            return {
                type,
                props: { ...props, text: "Link", href: "https://example.com" },
            };
        case "CardImage":
            return {
                type,
                props: { ...props, src: "", alt: "", position: "top" },
            };
        default:
            return { type, props };
    }
}
