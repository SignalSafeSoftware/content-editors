import { responsiveStackProperties } from "./responsiveLayout";
import { appearanceProperties } from "./slideAppearance";
import { canContainSlideBlock } from "./slideDocument";
import type { PuckSlideContentInput } from "./contracts/types.gen";

export const BOOTSTRAP_BLOCK_TYPES = [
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

    "Stack",
    "Divider",
    "Alert",
    "ContentList",
    "ContentListItem",
    "DescriptionList",
    "DescriptionTerm",
    "DescriptionDetails",
    "Container",
    "Text",
    "Figure",
    "Blockquote",
    "Figcaption",
    "Cite",
    "Table",
    "TableHead",
    "TableBody",
    "TableFoot",
    "TableRow",
    "TableHeader",
    "TableCell",
    "TableCaption",
    "Indicator",
    "Badge",
    "ListGroup",
    "ListGroupItem",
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
        types: [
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
        ],
    },
    {
        label: "Slide content",
        types: [
            "Stack",
            "Divider",
            "Alert",
            "ContentList",
            "ContentListItem",
            "DescriptionList",
            "DescriptionTerm",
            "DescriptionDetails",
        ],
    },
    {
        label: "Layout and text",
        types: [
            "Container",
            "Text",
            "Figure",
            "Blockquote",
            "Figcaption",
            "Cite",
        ],
    },
    {
        label: "Tables",
        types: [
            "Table",
            "TableHead",
            "TableBody",
            "TableFoot",
            "TableRow",
            "TableHeader",
            "TableCell",
            "TableCaption",
        ],
    },
    {
        label: "Indicators and lists",
        types: ["Indicator", "Badge", "ListGroup", "ListGroupItem"],
    },
    {
        label: "Cards",
        types: [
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
        ],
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
const options = (values: readonly string[]) =>
    values.map((value) => ({ label: value, value }));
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
const common: readonly BootstrapPropertyDefinition[] = [
    {
        name: "alignment",
        label: "Alignment",
        kind: "select",
        options: options(["start", "center", "end"]),
    },
    {
        name: "spacing",
        label: "Spacing",
        kind: "select",
        options: options(["compact", "normal", "relaxed"]),
    },
];
const inline: readonly BootstrapPropertyDefinition[] = [
    { name: "text", label: "Text", kind: "richText" },
];
function properties(
    type: BootstrapBlockType,
): readonly BootstrapPropertyDefinition[] {
    switch (type) {
        case "Group":
            return [
                {
                    name: "element",
                    label: "Element",
                    kind: "select",
                    options: options(["div", "section", "article", "aside"]),
                },
            ];
        case "Ratio":
            return [
                {
                    name: "aspectRatio",
                    label: "Aspect ratio",
                    kind: "select",
                    options: options(["1x1", "4x3", "16x9", "21x9"]),
                },
            ];
        case "Accordion":
            return [
                { name: "alwaysOpen", label: "Always open", kind: "boolean" },
                { name: "flush", label: "Flush", kind: "boolean" },
                {
                    name: "defaultActiveKey",
                    label: "Default active key",
                    kind: "text",
                },
            ];
        case "AccordionItem":
            return [
                { name: "eventKey", label: "Event key", kind: "text" },
                { name: "title", label: "Title", kind: "text" },
            ];
        case "Tabs":
            return [
                {
                    name: "defaultActiveKey",
                    label: "Default active key",
                    kind: "text",
                },
                {
                    name: "variant",
                    label: "Variant",
                    kind: "select",
                    options: options(["tabs", "pills", "underline"]),
                },
                { name: "fill", label: "Fill", kind: "boolean" },
                { name: "justify", label: "Justify", kind: "boolean" },
            ];
        case "Tab":
            return [
                { name: "eventKey", label: "Event key", kind: "text" },
                { name: "title", label: "Title", kind: "text" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
            ];
        case "Button":
            return [
                { name: "text", label: "Text", kind: "text" },
                {
                    name: "variant",
                    label: "Variant",
                    kind: "select",
                    options: options([
                        "primary",
                        "secondary",
                        "success",
                        "danger",
                        "warning",
                        "info",
                        "light",
                        "dark",
                    ]),
                },
                {
                    name: "size",
                    label: "Size",
                    kind: "select",
                    options: options(["sm", "lg"]),
                },
                { name: "outline", label: "Outline", kind: "boolean" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
                {
                    name: "action",
                    label: "Action",
                    kind: "select",
                    options: options([
                        "none",
                        "link",
                        "toggle",
                        "show",
                        "hide",
                        "select-tab",
                        "next-slide",
                        "previous-slide",
                    ]),
                },
                { name: "targetId", label: "Target id", kind: "text" },
                { name: "targetKey", label: "Target key", kind: "text" },
                { name: "href", label: "Href", kind: "text" },
                { name: "newWindow", label: "New window", kind: "boolean" },
            ];
        case "ButtonGroup":
            return [
                { name: "vertical", label: "Vertical", kind: "boolean" },
                {
                    name: "size",
                    label: "Size",
                    kind: "select",
                    options: options(["sm", "lg"]),
                },
            ];
        case "Reveal":
            return [
                { name: "defaultOpen", label: "Default open", kind: "boolean" },
            ];
        case "Tooltip":
            return [
                { name: "text", label: "Text", kind: "text" },
                {
                    name: "placement",
                    label: "Placement",
                    kind: "select",
                    options: options(["top", "bottom", "start", "end"]),
                },
            ];
        case "Popover":
            return [
                { name: "title", label: "Title", kind: "text" },
                { name: "text", label: "Text", kind: "text" },
                {
                    name: "placement",
                    label: "Placement",
                    kind: "select",
                    options: options(["top", "bottom", "start", "end"]),
                },
            ];
        case "Carousel":
            return [
                { name: "controls", label: "Controls", kind: "boolean" },
                { name: "indicators", label: "Indicators", kind: "boolean" },
                { name: "fade", label: "Fade", kind: "boolean" },
                { name: "interval", label: "Interval", kind: "number" },
                {
                    name: "defaultActiveKey",
                    label: "Default active key",
                    kind: "text",
                },
            ];
        case "CarouselItem":
            return [
                { name: "eventKey", label: "Event key", kind: "text" },
                { name: "title", label: "Title", kind: "text" },
                { name: "caption", label: "Caption", kind: "text" },
            ];
        case "Progress":
            return [
                { name: "value", label: "Value", kind: "number" },
                { name: "min", label: "Min", kind: "number" },
                { name: "max", label: "Max", kind: "number" },
                { name: "label", label: "Label", kind: "text" },
                { name: "variant", label: "Variant", kind: "text" },
                { name: "striped", label: "Striped", kind: "boolean" },
                { name: "animated", label: "Animated", kind: "boolean" },
            ];
        case "Modal":
            return [
                { name: "title", label: "Title", kind: "text" },
                { name: "defaultOpen", label: "Default open", kind: "boolean" },
                {
                    name: "size",
                    label: "Size",
                    kind: "select",
                    options: options(["sm", "lg", "xl", "fullscreen"]),
                },
                { name: "centered", label: "Centered", kind: "boolean" },
                { name: "scrollable", label: "Scrollable", kind: "boolean" },
                { name: "closeButton", label: "Close button", kind: "boolean" },
            ];
        case "Offcanvas":
            return [
                { name: "title", label: "Title", kind: "text" },
                { name: "defaultOpen", label: "Default open", kind: "boolean" },
                {
                    name: "placement",
                    label: "Placement",
                    kind: "select",
                    options: options(["start", "end", "top", "bottom"]),
                },
                { name: "backdrop", label: "Backdrop", kind: "boolean" },
                { name: "closeButton", label: "Close button", kind: "boolean" },
            ];
        case "Dropdown":
            return [
                { name: "text", label: "Text", kind: "text" },
                { name: "variant", label: "Variant", kind: "text" },
            ];
        case "DropdownItem":
            return [
                { name: "text", label: "Text", kind: "text" },
                {
                    name: "variant",
                    label: "Variant",
                    kind: "select",
                    options: options([
                        "primary",
                        "secondary",
                        "success",
                        "danger",
                        "warning",
                        "info",
                        "light",
                        "dark",
                    ]),
                },
                {
                    name: "size",
                    label: "Size",
                    kind: "select",
                    options: options(["sm", "lg"]),
                },
                { name: "outline", label: "Outline", kind: "boolean" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
                {
                    name: "action",
                    label: "Action",
                    kind: "select",
                    options: options([
                        "none",
                        "link",
                        "toggle",
                        "show",
                        "hide",
                        "select-tab",
                        "next-slide",
                        "previous-slide",
                    ]),
                },
                { name: "targetId", label: "Target id", kind: "text" },
                { name: "targetKey", label: "Target key", kind: "text" },
                { name: "href", label: "Href", kind: "text" },
                { name: "newWindow", label: "New window", kind: "boolean" },
            ];
        case "Toast":
            return [
                { name: "title", label: "Title", kind: "text" },
                { name: "defaultOpen", label: "Default open", kind: "boolean" },
                { name: "autohide", label: "Autohide", kind: "boolean" },
                { name: "delay", label: "Delay", kind: "number" },
            ];
        case "PracticeInput":
            return [
                { name: "label", label: "Label", kind: "text" },
                {
                    name: "type",
                    label: "Type",
                    kind: "select",
                    options: options(["text", "email", "number", "textarea"]),
                },
                { name: "placeholder", label: "Placeholder", kind: "text" },
                { name: "defaultValue", label: "Default value", kind: "text" },
                { name: "required", label: "Required", kind: "boolean" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
            ];
        case "PracticeSelect":
            return [
                { name: "label", label: "Label", kind: "text" },
                { name: "defaultValue", label: "Default value", kind: "text" },
                { name: "required", label: "Required", kind: "boolean" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
            ];
        case "PracticeCheck":
            return [
                { name: "label", label: "Label", kind: "text" },
                {
                    name: "type",
                    label: "Type",
                    kind: "select",
                    options: options(["checkbox", "switch", "radio"]),
                },
                {
                    name: "defaultChecked",
                    label: "Default checked",
                    kind: "boolean",
                },
                { name: "disabled", label: "Disabled", kind: "boolean" },
                { name: "name", label: "Name", kind: "text" },
            ];
        case "PracticeRange":
            return [
                { name: "label", label: "Label", kind: "text" },
                { name: "min", label: "Min", kind: "number" },
                { name: "max", label: "Max", kind: "number" },
                { name: "step", label: "Step", kind: "number" },
                {
                    name: "defaultValue",
                    label: "Default value",
                    kind: "number",
                },
                { name: "disabled", label: "Disabled", kind: "boolean" },
            ];
        case "Breadcrumb":
            return [];
        case "BreadcrumbItem":
            return [
                { name: "text", label: "Text", kind: "text" },
                { name: "href", label: "Href", kind: "text" },
                { name: "active", label: "Active", kind: "boolean" },
            ];
        case "Video":
            return [
                {
                    name: "captionsSrc",
                    label: "Captions VTT URL",
                    kind: "text",
                },
                {
                    name: "captionsLanguage",
                    label: "Captions language",
                    kind: "text",
                },
                {
                    name: "captionsLabel",
                    label: "Captions label",
                    kind: "text",
                },
                { name: "src", label: "Src", kind: "text" },
                { name: "poster", label: "Poster", kind: "text" },
                { name: "controls", label: "Controls", kind: "boolean" },
                { name: "autoPlay", label: "Auto play", kind: "boolean" },
                { name: "muted", label: "Muted", kind: "boolean" },
                { name: "loop", label: "Loop", kind: "boolean" },
            ];
        case "Audio":
            return [
                {
                    name: "captionsSrc",
                    label: "Captions VTT URL",
                    kind: "text",
                },
                {
                    name: "captionsLanguage",
                    label: "Captions language",
                    kind: "text",
                },
                {
                    name: "captionsLabel",
                    label: "Captions label",
                    kind: "text",
                },
                { name: "src", label: "Src", kind: "text" },
                { name: "controls", label: "Controls", kind: "boolean" },
                { name: "autoPlay", label: "Auto play", kind: "boolean" },
                { name: "muted", label: "Muted", kind: "boolean" },
                { name: "loop", label: "Loop", kind: "boolean" },
            ];
        case "Embed":
            return [
                { name: "src", label: "Src", kind: "text" },
                { name: "title", label: "Title", kind: "text" },
                {
                    name: "allowFullScreen",
                    label: "Allow full screen",
                    kind: "boolean",
                },
            ];

        case "Stack":
            return [
                ...responsiveStackProperties,
                {
                    name: "direction",
                    label: "Direction",
                    kind: "select",
                    options: options(["horizontal", "vertical"]),
                },
                {
                    name: "gap",
                    label: "Gap",
                    kind: "number",
                    min: 0,
                    max: 5,
                    step: 1,
                },
                {
                    name: "justify",
                    label: "Horizontal distribution",
                    kind: "select",
                    options: options([
                        "start",
                        "center",
                        "end",
                        "between",
                        "around",
                        "evenly",
                    ]),
                },
                {
                    name: "align",
                    label: "Item alignment",
                    kind: "select",
                    options: options(["start", "center", "end", "stretch"]),
                },
                { name: "wrap", label: "Wrap items", kind: "boolean" },
            ];
        case "Divider":
            return [
                {
                    name: "direction",
                    label: "Direction",
                    kind: "select",
                    options: options(["horizontal", "vertical"]),
                },
            ];
        case "Alert":
            return [
                { name: "dismissible", label: "Dismissible", kind: "boolean" },
                {
                    name: "variant",
                    label: "Variant",
                    kind: "select",
                    options: options(variants),
                },
            ];
        case "ContentList":
            return ["ordered", "unstyled", "inline"].map((name) => ({
                name,
                label: name[0]?.toUpperCase() + name.slice(1),
                kind: "boolean",
            }));
        case "Container":
            return [
                { name: "fluid", label: "Full width", kind: "boolean" },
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
                {
                    name: "element",
                    label: "Text element",
                    kind: "select",
                    options: options([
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
                },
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
                ].map(
                    (name): BootstrapPropertyDefinition => ({
                        name,
                        label: name[0]?.toUpperCase() + name.slice(1),
                        kind: "boolean",
                    }),
                ),
                {
                    name: "variant",
                    label: "Table variant",
                    kind: "select",
                    options: options(variants),
                },
                {
                    name: "responsiveBreakpoint",
                    label: "Responsive below",
                    kind: "select",
                    options: options(["sm", "md", "lg", "xl", "xxl"]),
                },
            ];
        case "TableHeader":
            return [
                {
                    name: "scope",
                    label: "Header scope",
                    kind: "select",
                    options: options(["col", "row", "colgroup", "rowgroup"]),
                },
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
                { name: "text", label: "Text", kind: "text" },
                {
                    name: "variant",
                    label: "Variant",
                    kind: "select",
                    options: options(variants),
                },
                { name: "pill", label: "Pill shape", kind: "boolean" },
                {
                    name: "element",
                    label: "Element",
                    kind: "select",
                    options: options(["span", "div"]),
                },
            ];
        case "ListGroup":
            return [
                { name: "horizontal", label: "Horizontal", kind: "boolean" },
                {
                    name: "horizontalBreakpoint",
                    label: "Horizontal from breakpoint",
                    kind: "select",
                    options: options(["sm", "md", "lg", "xl", "xxl"]),
                },
                { name: "numbered", label: "Numbered list", kind: "boolean" },
                { name: "flush", label: "Flush edges", kind: "boolean" },
            ];
        case "ListGroupItem":
            return [
                {
                    name: "variant",
                    label: "Item variant",
                    kind: "select",
                    options: options(variants),
                },
                { name: "active", label: "Active", kind: "boolean" },
                { name: "disabled", label: "Disabled", kind: "boolean" },
            ];
        case "CardTitle":
        case "CardSubtitle":
            return [
                ...inline,
                {
                    name: "element",
                    label: "Heading element",
                    kind: "select",
                    options: options(["h1", "h2", "h3", "h4", "h5", "h6"]),
                },
            ];
        case "CardText":
            return inline;
        case "CardLink":
            return [
                { name: "text", label: "Link text", kind: "text" },
                { name: "href", label: "Link URL", kind: "text" },
            ];
        case "CardImage":
            return [
                {
                    name: "objectFit",
                    label: "Image fit",
                    kind: "select",
                    options: options([
                        "contain",
                        "cover",
                        "fill",
                        "scale-down",
                        "none",
                    ]),
                },
                {
                    name: "aspectRatio",
                    label: "Aspect ratio",
                    kind: "select",
                    options: options(["1x1", "4x3", "16x9", "21x9"]),
                },
                {
                    name: "thumbnail",
                    label: "Thumbnail border",
                    kind: "boolean",
                },
                { name: "src", label: "Image URL", kind: "text" },
                { name: "alt", label: "Alternative text", kind: "text" },
                {
                    name: "position",
                    label: "Position",
                    kind: "select",
                    options: options(["top", "bottom"]),
                },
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
