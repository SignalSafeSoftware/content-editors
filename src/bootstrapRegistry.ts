import { appearanceProperties } from "./slideAppearance";
import { canContainSlideBlock } from "./slideDocument";
import type { PuckSlideContentInput } from "./contracts/types.gen";

export const BOOTSTRAP_BLOCK_TYPES = [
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
export type BootstrapPropertyValue = string | number | boolean | null;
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
        case "Stack":
            return [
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
): BootstrapPropertyValue {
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
