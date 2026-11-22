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
const common: readonly BootstrapPropertyDefinition[] = [
    selectProperty("alignment", "Alignment", ["start", "center", "end"]),
    selectProperty("spacing", "Spacing", ["compact", "normal", "relaxed"]),
];
const inline: readonly BootstrapPropertyDefinition[] = [property("text", "Text", "richText")];
function properties(type: BootstrapBlockType): readonly BootstrapPropertyDefinition[] {
    switch (type) {
        case "Group":
            return [selectProperty("element", "Element", ["div", "section", "article", "aside"])];
        case "Ratio":
            return [selectProperty("aspectRatio", "Aspect ratio", ["1x1", "4x3", "16x9", "21x9"])];
        case "Accordion":
            return [
                property("alwaysOpen", "Always open", "boolean"),
                property("flush", "Flush", "boolean"),
                property("defaultActiveKey", "Default active key", "text"),
            ];
        case "AccordionItem":
            return [property("eventKey", "Event key", "text"), property("title", "Title", "text")];
        case "Tabs":
            return [
                property("defaultActiveKey", "Default active key", "text"),
                selectProperty("variant", "Variant", ["tabs", "pills", "underline"]),
                property("fill", "Fill", "boolean"),
                property("justify", "Justify", "boolean"),
            ];
        case "Tab":
            return [
                property("eventKey", "Event key", "text"),
                property("title", "Title", "text"),
                property("disabled", "Disabled", "boolean"),
            ];
        case "Button":
        case "DropdownItem":
            return [
                property("text", "Text", "text"),
                selectProperty("variant", "Variant", [
                    "primary",
                    "secondary",
                    "success",
                    "danger",
                    "warning",
                    "info",
                    "light",
                    "dark",
                ]),
                selectProperty("size", "Size", ["sm", "lg"]),
                property("outline", "Outline", "boolean"),
                property("disabled", "Disabled", "boolean"),
                selectProperty("action", "Action", [
                    "none",
                    "link",
                    "toggle",
                    "show",
                    "hide",
                    "select-tab",
                    "next-slide",
                    "previous-slide",
                ]),
                property("targetId", "Target id", "text"),
                property("targetKey", "Target key", "text"),
                property("href", "Href", "text"),
                property("newWindow", "New window", "boolean"),
            ];
        case "ButtonGroup":
            return [
                property("vertical", "Vertical", "boolean"),
                selectProperty("size", "Size", ["sm", "lg"]),
            ];
        case "Reveal":
            return [property("defaultOpen", "Default open", "boolean")];
        case "Tooltip":
            return [
                property("text", "Text", "text"),
                selectProperty("placement", "Placement", ["top", "bottom", "start", "end"]),
            ];
        case "Popover":
            return [
                property("title", "Title", "text"),
                property("text", "Text", "text"),
                selectProperty("placement", "Placement", ["top", "bottom", "start", "end"]),
            ];
        case "Carousel":
            return [
                property("controls", "Controls", "boolean"),
                property("indicators", "Indicators", "boolean"),
                property("fade", "Fade", "boolean"),
                property("interval", "Interval", "number"),
                property("defaultActiveKey", "Default active key", "text"),
            ];
        case "CarouselItem":
            return [
                property("eventKey", "Event key", "text"),
                property("title", "Title", "text"),
                property("caption", "Caption", "text"),
            ];
        case "Progress":
            return [
                property("value", "Value", "number"),
                property("min", "Min", "number"),
                property("max", "Max", "number"),
                property("label", "Label", "text"),
                property("variant", "Variant", "text"),
                property("striped", "Striped", "boolean"),
                property("animated", "Animated", "boolean"),
            ];
        case "Modal":
            return [
                property("title", "Title", "text"),
                property("defaultOpen", "Default open", "boolean"),
                selectProperty("size", "Size", ["sm", "lg", "xl", "fullscreen"]),
                property("centered", "Centered", "boolean"),
                property("scrollable", "Scrollable", "boolean"),
                property("closeButton", "Close button", "boolean"),
            ];
        case "Offcanvas":
            return [
                property("title", "Title", "text"),
                property("defaultOpen", "Default open", "boolean"),
                selectProperty("placement", "Placement", ["start", "end", "top", "bottom"]),
                property("backdrop", "Backdrop", "boolean"),
                property("closeButton", "Close button", "boolean"),
            ];
        case "Dropdown":
            return [property("text", "Text", "text"), property("variant", "Variant", "text")];
        case "Toast":
            return [
                property("title", "Title", "text"),
                property("defaultOpen", "Default open", "boolean"),
                property("autohide", "Autohide", "boolean"),
                property("delay", "Delay", "number"),
            ];
        case "PracticeInput":
            return [
                property("label", "Label", "text"),
                selectProperty("type", "Type", ["text", "email", "number", "textarea"]),
                property("placeholder", "Placeholder", "text"),
                property("defaultValue", "Default value", "text"),
                property("required", "Required", "boolean"),
                property("disabled", "Disabled", "boolean"),
            ];
        case "PracticeSelect":
            return [
                property("label", "Label", "text"),
                property("defaultValue", "Default value", "text"),
                property("required", "Required", "boolean"),
                property("disabled", "Disabled", "boolean"),
            ];
        case "PracticeCheck":
            return [
                property("label", "Label", "text"),
                selectProperty("type", "Type", ["checkbox", "switch", "radio"]),
                property("defaultChecked", "Default checked", "boolean"),
                property("disabled", "Disabled", "boolean"),
                property("name", "Name", "text"),
            ];
        case "PracticeRange":
            return [
                property("label", "Label", "text"),
                property("min", "Min", "number"),
                property("max", "Max", "number"),
                property("step", "Step", "number"),
                property("defaultValue", "Default value", "number"),
                property("disabled", "Disabled", "boolean"),
            ];
        case "Breadcrumb":
            return [];
        case "BreadcrumbItem":
            return [
                property("text", "Text", "text"),
                property("href", "Href", "text"),
                property("active", "Active", "boolean"),
            ];
        case "Video":
        case "Audio":
            return [
                property("captionsSrc", "Captions VTT URL", "text"),
                property("captionsLanguage", "Captions language", "text"),
                property("captionsLabel", "Captions label", "text"),
                property("src", "Src", "text"),
                ...(type === "Video" ? [property("poster", "Poster", "text")] : []),
                property("controls", "Controls", "boolean"),
                property("autoPlay", "Auto play", "boolean"),
                property("muted", "Muted", "boolean"),
                property("loop", "Loop", "boolean"),
            ];
        case "Embed":
            return [
                property("src", "Src", "text"),
                property("title", "Title", "text"),
                property("allowFullScreen", "Allow full screen", "boolean"),
            ];

        case "Stack":
            return [
                ...responsiveStackProperties,
                selectProperty("direction", "Direction", ["horizontal", "vertical"]),
                {
                    name: "gap",
                    label: "Gap",
                    kind: "number",
                    min: 0,
                    max: 5,
                    step: 1,
                },
                selectProperty("justify", "Horizontal distribution", [
                    "start",
                    "center",
                    "end",
                    "between",
                    "around",
                    "evenly",
                ]),
                selectProperty("align", "Item alignment", ["start", "center", "end", "stretch"]),
                property("wrap", "Wrap items", "boolean"),
            ];
        case "Divider":
            return [selectProperty("direction", "Direction", ["horizontal", "vertical"])];
        case "Alert":
            return [
                property("dismissible", "Dismissible", "boolean"),
                selectProperty("variant", "Variant", variants),
            ];
        case "ContentList":
            return ["ordered", "unstyled", "inline"].map((name) => ({
                name,
                label: name[0]?.toUpperCase() + name.slice(1),
                kind: "boolean",
            }));
        case "Container":
            return [
                property("fluid", "Full width", "boolean"),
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
            return [
                ...inline,
                selectProperty("element", "Text element", [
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
            ];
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
                selectProperty("variant", "Table variant", variants),
                selectProperty("responsiveBreakpoint", "Responsive below", [
                    "sm",
                    "md",
                    "lg",
                    "xl",
                    "xxl",
                ]),
            ];
        case "TableHeader":
            return [
                selectProperty("scope", "Header scope", ["col", "row", "colgroup", "rowgroup"]),
                ...properties("TableCell"),
            ];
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
            return [
                property("text", "Text", "text"),
                selectProperty("variant", "Variant", variants),
                property("pill", "Pill shape", "boolean"),
                selectProperty("element", "Element", ["span", "div"]),
            ];
        case "ListGroup":
            return [
                property("horizontal", "Horizontal", "boolean"),
                selectProperty("horizontalBreakpoint", "Horizontal from breakpoint", [
                    "sm",
                    "md",
                    "lg",
                    "xl",
                    "xxl",
                ]),
                property("numbered", "Numbered list", "boolean"),
                property("flush", "Flush edges", "boolean"),
            ];
        case "ListGroupItem":
            return [
                selectProperty("variant", "Item variant", variants),
                property("active", "Active", "boolean"),
                property("disabled", "Disabled", "boolean"),
            ];
        case "CardTitle":
        case "CardSubtitle":
            return [
                ...inline,
                selectProperty("element", "Heading element", ["h1", "h2", "h3", "h4", "h5", "h6"]),
            ];
        case "CardText":
            return inline;
        case "CardLink":
            return [property("text", "Link text", "text"), property("href", "Link URL", "text")];
        case "CardImage":
            return [
                selectProperty("objectFit", "Image fit", [
                    "contain",
                    "cover",
                    "fill",
                    "scale-down",
                    "none",
                ]),
                selectProperty("aspectRatio", "Aspect ratio", ["1x1", "4x3", "16x9", "21x9"]),
                property("thumbnail", "Thumbnail border", "boolean"),
                property("src", "Image URL", "text"),
                property("alt", "Alternative text", "text"),
                selectProperty("position", "Position", ["top", "bottom"]),
            ];
        default:
            return [];
    }
}
export function bootstrapBlockDefinition(type: BootstrapBlockType) {
    return {
        type,
        label: LABELS[type],
        allowedChildren: SLIDE_BLOCK_TYPES.filter((child) =>
            canContainSlideBlock(type, child),
        ),
        properties: [...properties(type), ...common, ...appearanceProperties],
    };
}
export function bootstrapPropertyValue(
    block: { props: { id: string } },
    name: string,
): string | number | boolean | null {
    const value = Object.entries(block.props).find(
        ([key]) => key === name,
    )?.[1];
    return typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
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
