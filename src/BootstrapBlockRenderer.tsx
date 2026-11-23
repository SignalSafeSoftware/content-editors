import {
    responsiveContainerClassName,
    stackLayoutStyle,
} from "./responsiveLayout";
import { useSlideInteractions } from "./SlideInteractions";
import {
    InteractiveBootstrapBlock,
    isInteractiveBlock,
} from "./InteractiveBootstrapBlocks";
import { slideAppearance, spacingStyles } from "./slideAppearance";
import { createElement, type HTMLAttributes, type ReactNode } from "react";
import {
    Alert,
    Stack,
    Badge,
    Card,
    CardGroup,
    Container,
    Figure,
    ListGroup,
    Table,
} from "react-bootstrap";
import { BootstrapInlineText, safeBootstrapUrl } from "./BootstrapInlineText";
import type { BootstrapBlock } from "./bootstrapRegistry";

export type BootstrapBlockRendererProps = Readonly<{
    block: BootstrapBlock;
    children?: ReactNode;
    surfaceProps?: HTMLAttributes<HTMLElement>;
    elementRef?: (node: HTMLElement | null) => void;
}>;
/** Bootstrap owns presentation; the host supplies editable child slots and root interaction props. */
export function BootstrapBlockRenderer({
    block,
    children,
    surfaceProps,
    elementRef,
}: BootstrapBlockRendererProps) {
    const runtime = useSlideInteractions();
    const data = block.props;
    const className = [
        slideAppearance(data),
        data.alignment ? `text-${data.alignment}` : "",
        data.spacing
            ? { compact: "p-1", normal: "p-3", relaxed: "p-5" }[data.spacing]
            : "",
        data.background ? `bg-${data.background}` : "",
        surfaceProps?.className ?? "",
    ]
        .filter(Boolean)
        .join(" ");
    const shared = {
        ...surfaceProps,
        id: `${runtime.scopeId}-${data.id}`,
        "aria-label": data.ariaLabel ?? surfaceProps?.["aria-label"],
        className,
        ref: elementRef,
        style: { ...surfaceProps?.style, ...spacingStyles(data) },
    };
    if (isInteractiveBlock(block))
        return (
            <InteractiveBootstrapBlock block={block} shared={shared}>
                {children}
            </InteractiveBootstrapBlock>
        );
    switch (block.type) {
        case "Stack":
        case "Divider":
        case "Alert":
        case "ContentList":
        case "ContentListItem":
        case "DescriptionList":
        case "DescriptionTerm":
        case "DescriptionDetails":
            return renderContentBlock({ block, children, shared, className, runtime });
        case "Container":
        case "Text":
        case "Figure":
        case "Blockquote":
        case "Figcaption":
        case "Cite":
            return renderLayoutBlock({ block, children, shared, className });
        case "Table":
        case "TableHead":
        case "TableBody":
        case "TableFoot":
        case "TableRow":
        case "TableHeader":
        case "TableCell":
        case "TableCaption":
            return renderTableBlock({ block, children, shared, className });
        case "Indicator":
        case "Badge":
        case "ListGroup":
        case "ListGroupItem":
            return renderIndicatorBlock({ block, children, shared, className });
        case "Card":
        case "CardHeader":
        case "CardBody":
        case "CardFooter":
        case "CardTitle":
        case "CardSubtitle":
        case "CardText":
        case "CardLink":
        case "CardImage":
        case "CardImageOverlay":
        case "CardGroup":
            return renderCardBlock({ block, children, shared, className });
    }
}
type BlockSurface = HTMLAttributes<HTMLElement> & Readonly<{ ref?: (node: HTMLElement | null) => void }>;
function renderContentBlock({ block, children, shared, className, runtime }: Readonly<{
    block: Extract<BootstrapBlock, { type: "Stack" | "Divider" | "Alert" | "ContentList" | "ContentListItem" | "DescriptionList" | "DescriptionTerm" | "DescriptionDetails" }>;
    children: ReactNode;
    shared: BlockSurface;
    className: string;
    runtime: ReturnType<typeof useSlideInteractions>;
}>) {
    switch (block.type) {
        case "Stack":
            return (
                <Stack
                    {...shared}
                    direction={block.props.direction}
                    gap={block.props.gap}
                    style={{
                        ...shared.style,
                        ...stackLayoutStyle(block.props),
                    }}
                    className={`${className} lesson-responsive-stack justify-content-${block.props.justify} align-items-${block.props.align} ${block.props.wrap ? "flex-wrap" : "flex-nowrap"}`}
                >
                    {children}
                </Stack>
            );
        case "Divider":
            return block.props.direction === "vertical" ? (
                <hr
                    {...shared}
                    className={`${className} vr`}
                    style={{ border: 0, margin: 0, ...shared.style }}
                    aria-orientation="vertical"
                />
            ) : (
                <hr {...shared} />
            );
        case "Alert":
            return (
                <Alert
                    {...shared}
                    variant={block.props.variant}
                    dismissible={!runtime.authoring && block.props.dismissible}
                    show={
                        runtime.authoring ||
                        (runtime.state[block.props.id]?.open ?? true)
                    }
                    onClose={() =>
                        runtime.update(block.props.id, { open: false })
                    }
                >
                    {children}
                </Alert>
            );
        case "ContentList":
            return createElement(
                block.props.ordered ? "ol" : "ul",
                {
                    ...shared,
                    className: `${className} ${block.props.unstyled ? "list-unstyled" : ""} ${block.props.inline ? "list-inline" : ""}`,
                },
                children,
            );
        case "ContentListItem":
            return <li {...shared}>{children}</li>;
        case "DescriptionList":
            return <dl {...shared}>{children}</dl>;
        case "DescriptionTerm":
            return <dt {...shared}>{children}</dt>;
        case "DescriptionDetails":
            return <dd {...shared}>{children}</dd>;

    }
}
function renderLayoutBlock({ block, children, shared, className }: Readonly<{
    block: Extract<BootstrapBlock, { type: "Container" | "Text" | "Figure" | "Blockquote" | "Figcaption" | "Cite" }>;
    children: ReactNode;
    shared: BlockSurface;
    className: string;
}>) {
    switch (block.type) {
        case "Container":
            return (
                <Container
                    {...shared}
                    fluid={block.props.fluid}
                    className={[
                        className,
                        responsiveContainerClassName(block.props.fluid),
                        `p-${block.props.padding ?? 3}`,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    {children}
                </Container>
            );
        case "Text":
            return createElement(
                block.props.element === "lead" ? "p" : block.props.element,
                {
                    ...shared,
                    className: [
                        className,
                        block.props.element === "lead" ? "lead" : "",
                    ]
                        .filter(Boolean)
                        .join(" "),
                },
                children ?? (
                    <BootstrapInlineText
                        text={block.props.text}
                        format={block.props.format}
                    />
                ),
            );
        case "Figure":
            return <Figure {...shared}>{children}</Figure>;
        case "Blockquote":
            return (
                <blockquote
                    {...shared}
                    className={[className, "blockquote"]
                        .filter(Boolean)
                        .join(" ")}
                >
                    {children}
                </blockquote>
            );
        case "Figcaption":
            return <Figure.Caption {...shared}>{children}</Figure.Caption>;
        case "Cite":
            return <cite {...shared}>{children}</cite>;

    }
}
function renderTableBlock({ block, children, shared, className }: Readonly<{
    block: Extract<BootstrapBlock, { type: "Table" | "TableHead" | "TableBody" | "TableFoot" | "TableRow" | "TableHeader" | "TableCell" | "TableCaption" }>;
    children: ReactNode;
    shared: BlockSurface;
    className: string;
}>) {
    switch (block.type) {
        case "Table":
            return (
                <Table
                    {...shared}
                    striped={
                        block.props.stripedColumns
                            ? "columns"
                            : block.props.striped
                    }
                    size={block.props.compact ? "sm" : undefined}
                    borderless={block.props.borderless ?? undefined}
                    variant={block.props.variant ?? undefined}
                    className={`${className} ${block.props.captionTop ? "caption-top" : ""}`}
                    bordered={block.props.bordered}
                    hover={block.props.hover}
                    responsive={
                        block.props.responsive
                            ? (block.props.responsiveBreakpoint ?? true)
                            : false
                    }
                >
                    {children}
                </Table>
            );
        case "TableHead":
            return <thead {...shared}>{children}</thead>;
        case "TableBody":
            return <tbody {...shared}>{children}</tbody>;
        case "TableFoot":
            return <tfoot {...shared}>{children}</tfoot>;
        case "TableRow":
            return <tr {...shared}>{children}</tr>;
        case "TableHeader":
            return (
                <th
                    {...shared}
                    scope={block.props.scope}
                    colSpan={block.props.colSpan}
                    rowSpan={block.props.rowSpan}
                >
                    {children}
                </th>
            );
        case "TableCell":
            return (
                <td
                    {...shared}
                    colSpan={block.props.colSpan}
                    rowSpan={block.props.rowSpan}
                >
                    {children}
                </td>
            );
        case "TableCaption":
            return <caption {...shared}>{children}</caption>;

    }
}
function renderIndicatorBlock({ block, children, shared }: Readonly<{
    block: Extract<BootstrapBlock, { type: "Indicator" | "Badge" | "ListGroup" | "ListGroupItem" }>;
    children: ReactNode;
    shared: BlockSurface;
    className: string;
}>) {
    switch (block.type) {
        case "Indicator":
            return (
                <Badge
                    {...shared}
                    role="status"
                    as={block.props.element}
                    bg={block.props.variant}
                    pill={block.props.pill}
                >
                    {block.props.text}
                </Badge>
            );
        case "Badge":
            return (
                <Badge
                    {...shared}
                    as={block.props.element}
                    bg={block.props.variant}
                    pill={block.props.pill}
                >
                    {block.props.text}
                </Badge>
            );
        case "ListGroup":
            return (
                <ListGroup
                    {...shared}
                    horizontal={
                        block.props.horizontalBreakpoint ??
                        block.props.horizontal
                    }
                    numbered={block.props.numbered}
                    as={block.props.numbered ? "ol" : "ul"}
                    onSelect={undefined}
                    variant={block.props.flush ? "flush" : undefined}
                >
                    {children}
                </ListGroup>
            );
        case "ListGroupItem":
            return (
                <ListGroup.Item
                    as="li"
                    {...shared}
                    variant={block.props.variant ?? undefined}
                    active={block.props.active}
                    disabled={block.props.disabled}
                >
                    {children}
                </ListGroup.Item>
            );

    }
}
function renderCardBlock({ block, children, shared, className }: Readonly<{
    block: Extract<BootstrapBlock, { type: "Card" | "CardHeader" | "CardBody" | "CardFooter" | "CardTitle" | "CardSubtitle" | "CardText" | "CardLink" | "CardImage" | "CardImageOverlay" | "CardGroup" }>;
    children: ReactNode;
    shared: BlockSurface;
    className: string;
}>) {
    switch (block.type) {
        case "Card":
            return <Card {...shared}>{children}</Card>;
        case "CardHeader":
            return <Card.Header {...shared}>{children}</Card.Header>;
        case "CardBody":
            return <Card.Body {...shared}>{children}</Card.Body>;
        case "CardFooter":
            return <Card.Footer {...shared}>{children}</Card.Footer>;
        case "CardTitle":
            return (
                <Card.Title {...shared} as={block.props.element}>
                    {children ?? (
                        <BootstrapInlineText
                            text={block.props.text}
                            format={block.props.format}
                        />
                    )}
                </Card.Title>
            );
        case "CardSubtitle":
            return (
                <Card.Subtitle {...shared} as={block.props.element}>
                    {children ?? (
                        <BootstrapInlineText
                            text={block.props.text}
                            format={block.props.format}
                        />
                    )}
                </Card.Subtitle>
            );
        case "CardText":
            return (
                <Card.Text {...shared}>
                    {children ?? (
                        <BootstrapInlineText
                            text={block.props.text}
                            format={block.props.format}
                        />
                    )}
                </Card.Text>
            );
        case "CardLink":
            return (
                <Card.Link
                    {...shared}
                    href={safeBootstrapUrl(block.props.href)}
                >
                    {block.props.text}
                </Card.Link>
            );
        case "CardImage":
            return (
                <Card.Img
                    {...shared}
                    src={
                        block.props.src.startsWith("#")
                            ? undefined
                            : safeBootstrapUrl(block.props.src, false)
                    }
                    alt={block.props.alt}
                    className={`${className} ${block.props.thumbnail ? "img-thumbnail" : ""} ${imageFitClass(block.props.objectFit)}`}
                    style={
                        block.props.aspectRatio
                            ? {
                                  ...spacingStyles(block.props),
                                  aspectRatio: block.props.aspectRatio.replace(
                                      "x",
                                      " / ",
                                  ),
                                  objectFit: block.props.objectFit ?? "cover",
                              }
                            : spacingStyles(block.props)
                    }
                    variant={block.props.position}
                />
            );
        case "CardImageOverlay":
            return <Card.ImgOverlay {...shared}>{children}</Card.ImgOverlay>;
        case "CardGroup":
            return <CardGroup {...shared}>{children}</CardGroup>;
    }
}

function imageFitClass(fit: Extract<BootstrapBlock, { type: "CardImage" }>['props']['objectFit']): string {
    return fit ? `object-fit-${fit}` : "";
}
