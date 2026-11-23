import {
    createContext,
    createElement,
    useContext,
    useCallback,
    useMemo,
    useEffect,
    useId,
    useRef,
    useState,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import {
    Accordion,
    Breadcrumb,
    Button,
    ButtonGroup,
    Dropdown,
    Form,
    Modal,
    Nav,
    Offcanvas,
    OverlayTrigger,
    Popover,
    ProgressBar,
    Ratio,
    Toast,
    Tooltip,
} from "react-bootstrap";
import type { BootstrapBlock } from "./bootstrapRegistry";
import { safeBootstrapUrl } from "./BootstrapInlineText";
import { useSlideInteractions } from "./SlideInteractions";
type BlockSurface = HTMLAttributes<HTMLElement> &
    Readonly<{ ref?: (node: HTMLElement | null) => void }>;
export const INTERACTIVE_BLOCK_TYPES = [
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
type InteractiveType = (typeof INTERACTIVE_BLOCK_TYPES)[number];
export type InteractiveBlock = Extract<
    BootstrapBlock,
    { type: InteractiveType }
>;
export function isInteractiveBlock(
    block: BootstrapBlock,
): block is InteractiveBlock {
    const types: readonly BootstrapBlock['type'][] = INTERACTIVE_BLOCK_TYPES;
    return types.includes(block.type);
}
type Item = Readonly<{
    id: string;
    key: string;
    title: string;
    disabled: boolean;
}>;
type Compound = Readonly<{
    selected: string;
    register: (item: Item) => () => void;
}>;
const CompoundContext = createContext<Compound>({
    selected: "",
    register: () => () => undefined,
});
function useItem(
    id: string,
    eventKey: string,
    title: string,
    disabled = false,
) {
    const parent = useContext(CompoundContext);
    const register = parent.register;
    useEffect(
        () => register({ id, key: eventKey, title, disabled }),
        [id, eventKey, title, disabled, register],
    );
    return parent;
}
function appendUniqueItem(items: readonly Item[], item: Item): readonly Item[] {
    return items.some((existing) => existing.key === item.key) ? items : [...items, item];
}
function selectedItemKey(items: readonly Item[], requestedKey: string | undefined): string {
    const requested = items.find((item) => item.key === requestedKey);
    return requested?.key ?? items[0]?.key ?? "";
}
function carouselClassName(fade: boolean | undefined): string {
    return fade ? "carousel carousel-fade" : "carousel ";
}
function useReducedMotion(): boolean {
    const [reducedMotion, setReducedMotion] = useState(
        () =>
            typeof matchMedia === "function" &&
            matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    useEffect(() => {
        if (typeof matchMedia !== "function") return;
        const query = matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReducedMotion(query.matches);
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);
    return reducedMotion;
}
function CompoundBlock({
    block,
    children,
    shared,
}: Readonly<{
    block: Extract<InteractiveBlock, { type: "Tabs" | "Carousel" }>;
    children: ReactNode;
    shared: BlockSurface;
}>) {
    const runtime = useSlideInteractions();
    const [registeredItems, setRegisteredItems] = useState<readonly Item[]>([]);
    const items = useMemo(() => [...registeredItems].sort(
        (left, right) =>
            runtime.blockOrder.indexOf(left.id) -
            runtime.blockOrder.indexOf(right.id),
    ), [registeredItems, runtime.blockOrder]);
    const [paused, setPaused] = useState(false);
    useEffect(() => setPaused(false), [runtime.revision]);
    const reducedMotion = useReducedMotion();
    const register = useCallback((item: Item) => {
        setRegisteredItems((current) => appendUniqueItem(current, item));
        return () => setRegisteredItems((current) => current.filter((existing) => existing.key !== item.key));
    }, []);
    const availableItems = block.type === "Tabs" ? items.filter((item) => !item.disabled) : items;
    const requestedKey = runtime.state[block.props.id]?.selected ?? block.props.defaultActiveKey;
    const selected = selectedItemKey(availableItems, requestedKey);
    const compound = useMemo(() => ({ selected, register }), [selected, register]);
    const select = (key: string) =>
        runtime.update(block.props.id, { selected: key });
    const move = (offset: number) => {
        const index = items.findIndex((item) => item.key === selected);
        const next = items[(index + offset + items.length) % items.length];
        // Enabled controls require two items; registration produces a dense array.
        select(next.key);
    };
    useEffect(() => {
        if (
            block.type !== "Carousel" ||
            runtime.authoring ||
            !runtime.playbackActive ||
            paused ||
            reducedMotion ||
            !block.props.interval ||
            items.length < 2
        )
            return;
        const timer = setInterval(() => {
            const index = items.findIndex((item) => item.key === selected);
            const next = items[(index + 1) % items.length];
            // The timer captures the dense array only after its two-item guard.
            runtime.update(block.props.id, { selected: next.key });
        }, block.props.interval);
        return () => clearInterval(timer);
    }, [block, items, runtime, selected, paused, reducedMotion]);
    return (
        <CompoundContext.Provider value={compound}>
            <div {...shared}>
                {block.type === "Tabs" ? (
                    <Nav
                        activeKey={selected}
                        aria-label={block.props.ariaLabel || "Tabs"}
                        variant={block.props.variant}
                        fill={block.props.fill}
                        justify={block.props.justify}
                        role="tablist"
                        onSelect={(key) => {
                            if (key) select(key);
                        }}
                    >
                        {items.map((item) => (
                            <Nav.Item key={item.key}>
                                <Nav.Link
                                    as="button"
                                    type="button"
                                    id={`${runtime.scopeId}-${block.props.id}-${item.key}-tab`}
                                    eventKey={item.key}
                                    role="tab"
                                    aria-selected={selected === item.key}
                                    aria-controls={`${runtime.scopeId}-${block.props.id}-${item.key}`}
                                    disabled={item.disabled}
                                    active={selected === item.key}
                                    onClick={() => select(item.key)}
                                >
                                    {item.title}
                                </Nav.Link>
                            </Nav.Item>
                        ))}
                    </Nav>
                ) : null}
                <div
                    className={
                        block.type === "Carousel"
                            ? carouselClassName(block.props.fade)
                            : "tab-content"
                    }
                >
                    {children}
                </div>
                {block.type === "Carousel" && !runtime.authoring ? (
                        <ButtonGroup aria-label="Carousel navigation">
                            {(block.props.interval ?? 0) > 0 ? (
                                <Button
                                    aria-pressed={paused}
                                    onClick={() => setPaused((value) => !value)}
                                >
                                    {paused
                                        ? "Resume slideshow"
                                        : "Pause slideshow"}
                                </Button>
                            ) : null}
                            {block.props.controls ? (
                                <>
                                    <Button
                                        onClick={() => move(-1)}
                                        disabled={items.length < 2}
                                        aria-label="Previous slide"
                                    >
                                        Previous
                                    </Button>
                                    <Button
                                        onClick={() => move(1)}
                                        disabled={items.length < 2}
                                        aria-label="Next slide"
                                    >
                                        Next
                                    </Button>
                                </>
                            ) : null}
                            {block.props.indicators
                                ? items.map((item, index) => (
                                      <Button
                                          key={item.key}
                                          aria-label={`Show slide ${index + 1}`}
                                          aria-pressed={item.key === selected}
                                          onClick={() => select(item.key)}
                                      >
                                          {index + 1}
                                      </Button>
                                  ))
                                : null}
                        </ButtonGroup>
                ) : null}
            </div>
        </CompoundContext.Provider>
    );
}
function CompoundItem({
    block,
    children,
    shared,
}: Readonly<{
    block: Extract<InteractiveBlock, { type: "Tab" | "CarouselItem" }>;
    children: ReactNode;
    shared: BlockSurface;
}>) {
    const parent = useItem(
        block.props.id,
        block.props.eventKey,
        block.props.title ?? "",
        block.type === "Tab" && block.props.disabled,
    );
    const runtime = useSlideInteractions();
    const active = parent.selected === block.props.eventKey;
    const attributes: BlockSurface = {
        ...shared,
        id: `${runtime.scopeId}-${block.props.parentId}-${block.props.eventKey}`,
        hidden: !runtime.authoring && !active,
        'aria-label': block.props.title,
        className: `${shared.className ?? ""} ${block.type === "Tab" ? "tab-pane" : "carousel-item"} ${active || runtime.authoring ? "active show" : ""}`,
    };
    const content = <>
        {runtime.authoring && block.props.title ? <h3 className="h6">{block.props.title}</h3> : null}
        {children}
        {block.type === "CarouselItem" && block.props.caption ? <p>{block.props.caption}</p> : null}
    </>;
    if (block.type === "Tab") return <div
        {...attributes}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`${runtime.scopeId}-${block.props.parentId}-${block.props.eventKey}-tab`}
    >{content}</div>;
    return <fieldset {...attributes}>{content}</fieldset>;
}
export function InteractiveBootstrapBlock({
    block,
    children,
    shared,
}: Readonly<{
    block: InteractiveBlock;
    children?: ReactNode;
    shared: BlockSurface;
}>) {
    const runtime = useSlideInteractions();
    const controlId = useId();
    const data = block.props;
    const media = useRef<HTMLMediaElement | null>(null);
    const autoPlay = "autoPlay" in data && data.autoPlay === true;
    useEffect(() => {
        const element = media.current;
        if (!element || runtime.authoring) return;
        if (!runtime.playbackActive) element.pause();
        else if (autoPlay) void element.play().catch(() => undefined);
    }, [runtime.authoring, runtime.playbackActive, autoPlay]);
    const open =
        runtime.state[data.id]?.open ??
        ("defaultOpen" in data ? data.defaultOpen : false);
    const close = () => runtime.update(data.id, { open: false });
    switch (block.type) {
        case "Group":
        case "Ratio":
        case "Accordion":
        case "AccordionItem":
        case "Tabs":
        case "Carousel":
        case "Tab":
        case "CarouselItem":
            return renderStructureBlock({ block, children, shared, runtime });
        case "Button":
        case "DropdownItem":
        case "ButtonGroup":
        case "Reveal":
            return renderActionBlock({ block, children, shared, runtime, open });
        case "Tooltip":
        case "Popover":
        case "Progress":
            return renderHintBlock({ block, children, shared, runtime, controlId });
        case "Modal":
        case "Offcanvas":
        case "Dropdown":
        case "Toast":
            return renderOverlayBlock({ block, children, shared, runtime, controlId, open, close });
        case "PracticeInput":
        case "PracticeSelect":
        case "PracticeCheck":
        case "PracticeRange":
            return renderPracticeBlock({ block, children, shared, runtime, controlId });
        case "Breadcrumb":
        case "BreadcrumbItem":
        case "Video":
        case "Audio":
        case "Embed":
            return renderContentBlock({ block, children, shared, runtime, media });
    }
}

type InteractiveRuntime = ReturnType<typeof useSlideInteractions>;
function renderStructureBlock({ block, children, shared, runtime }: Readonly<{
    block: Extract<InteractiveBlock, { type: "Group" | "Ratio" | "Accordion" | "AccordionItem" | "Tabs" | "Carousel" | "Tab" | "CarouselItem" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
}>) {
    switch (block.type) {
        case "Group":
            return createElement(
                block.props.element ?? "div",
                shared,
                children,
            );
        case "Ratio":
            return (
                <Ratio {...shared} aspectRatio={block.props.aspectRatio}>
                    {<div>{children}</div>}
                </Ratio>
            );
        case "Accordion":
            return (
                <Accordion
                    key={runtime.revision}
                    {...shared}
                    onSelect={undefined}
                    alwaysOpen={block.props.alwaysOpen}
                    flush={block.props.flush}
                    defaultActiveKey={
                        runtime.authoring
                            ? undefined
                            : block.props.defaultActiveKey
                    }
                >
                    {children}
                </Accordion>
            );
        case "AccordionItem":
            return runtime.authoring ? (
                <section {...shared}>
                    <h3 className="h6">{block.props.title}</h3>
                    {children}
                </section>
            ) : (
                <Accordion.Item {...shared} eventKey={block.props.eventKey}>
                    <Accordion.Header>{block.props.title}</Accordion.Header>
                    <Accordion.Body>{children}</Accordion.Body>
                </Accordion.Item>
            );
        case "Tabs":
        case "Carousel":
            return (
                <CompoundBlock block={block} shared={shared}>
                    {children}
                </CompoundBlock>
            );
        case "Tab":
        case "CarouselItem":
            return (
                <CompoundItem block={block} shared={shared}>
                    {children}
                </CompoundItem>
            );

    }
}
function blockActionProps(
    props: Extract<InteractiveBlock, { type: "Button" | "DropdownItem" }>['props'],
    runtime: InteractiveRuntime,
) {
    const href =
        props.action === "link"
            ? safeBootstrapUrl(props.href ?? "")
            : undefined;
    return {
        disabled:
            props.disabled ||
            (props.action === "next-slide" &&
                runtime.canNavigate?.next === false) ||
            (props.action === "previous-slide" &&
                runtime.canNavigate?.previous === false),
        onClick: () => runtime.execute(props),
        "aria-controls": props.targetId
            ? `${runtime.scopeId}-${props.targetId}`
            : undefined,
        "aria-expanded":
            props.targetId &&
            ["toggle", "show", "hide"].includes(props.action ?? "none")
                ? (runtime.state[props.targetId]?.open ?? false)
                : undefined,
        href: runtime.authoring ? undefined : href,
        target: props.newWindow ? "_blank" : undefined,
        rel: props.newWindow ? "noopener noreferrer" : undefined,
    };

}
function renderActionBlock({ block, children, shared, runtime, open }: Readonly<{
    block: Extract<InteractiveBlock, { type: "Button" | "DropdownItem" | "ButtonGroup" | "Reveal" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
    open: boolean | undefined;
}>) {
    switch (block.type) {
        case "Button":
        case "DropdownItem": {
            const props = block.props;
            const actionProps = blockActionProps(props, runtime);
            return block.type === "DropdownItem" ? (
                <Dropdown.Item {...shared} {...actionProps}>
                    {props.text}
                </Dropdown.Item>
            ) : (
                <Button
                    {...shared}
                    {...actionProps}
                    variant={`${props.outline ? "outline-" : ""}${props.variant}`}
                    size={props.size ?? undefined}
                >
                    {props.text}
                </Button>
            );
        }
        case "ButtonGroup":
            return (
                <ButtonGroup
                    {...shared}
                    vertical={block.props.vertical}
                    size={block.props.size ?? undefined}
                    aria-label={block.props.ariaLabel ?? undefined}
                >
                    {children}
                </ButtonGroup>
            );
        case "Reveal":
            return (
                <div {...shared} hidden={!runtime.authoring && !open}>
                    {children}
                </div>
            );

    }
}
function renderHintBlock({ block, children, shared, runtime, controlId }: Readonly<{
    block: Extract<InteractiveBlock, { type: "Tooltip" | "Popover" | "Progress" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
    controlId: string;
}>) {
    switch (block.type) {
        case "Tooltip":
        case "Popover": {
            const placement = overlayPlacement(block.props.placement);
            const overlay =
                block.type === "Tooltip" ? (
                    <Tooltip id={`${controlId}-hint`}>
                        {block.props.text}
                    </Tooltip>
                ) : (
                    <Popover id={`${controlId}-hint`}>
                        <Popover.Header>{block.props.title}</Popover.Header>
                        <Popover.Body>{block.props.text}</Popover.Body>
                    </Popover>
                );
            return runtime.authoring ? (
                <div {...shared}>
                    {children}
                    <small>{block.props.text}</small>
                </div>
            ) : (
                <div {...shared}>
                    {children}
                    <OverlayTrigger
                        key={runtime.revision}
                        trigger={
                            block.type === "Tooltip"
                                ? ["hover", "focus"]
                                : ["click"]
                        }
                        rootClose
                        placement={placement}
                        overlay={overlay}
                    >
                        <Button variant="link">
                            {block.type === "Popover"
                                ? block.props.title || "More information"
                                : "More information"}
                        </Button>
                    </OverlayTrigger>
                </div>
            );
        }
        case "Progress":
            return (
                <ProgressBar
                    {...shared}
                    aria-label={block.props.ariaLabel || "Progress"}
                    now={block.props.value}
                    min={block.props.min}
                    max={block.props.max}
                    label={block.props.label}
                    variant={block.props.variant}
                    striped={block.props.striped}
                    animated={block.props.animated}
                />
            );

    }
}
function renderOverlayBlock({ block, children, shared, runtime, controlId, open, close }: Readonly<{
    block: Extract<InteractiveBlock, { type: "Modal" | "Offcanvas" | "Dropdown" | "Toast" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
    controlId: string;
    open: boolean | undefined;
    close: () => void;
}>) {
    switch (block.type) {
        case "Modal":
            return runtime.authoring ? (
                <section {...shared} aria-label={block.props.title}>
                    <h3 className="h6">{block.props.title}</h3>
                    {children}
                </section>
            ) : (
                <Modal
                    className="lesson-slides"
                    show={open}
                    onHide={close}
                    size={
                        block.props.size === "fullscreen"
                            ? undefined
                            : block.props.size
                    }
                    fullscreen={
                        block.props.size === "fullscreen" ? true : undefined
                    }
                    centered={block.props.centered}
                    scrollable={block.props.scrollable}
                    aria-labelledby={`${controlId}-title`}
                >
                    <Modal.Header closeButton={block.props.closeButton}>
                        <Modal.Title id={`${controlId}-title`}>
                            {block.props.title}
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body
                        {...shared}
                        className={`${shared.className ?? ""} lesson-slide`}
                    >
                        {children}
                    </Modal.Body>
                </Modal>
            );
        case "Offcanvas":
            return runtime.authoring ? (
                <section {...shared} aria-label={block.props.title}>
                    <h3 className="h6">{block.props.title}</h3>
                    {children}
                </section>
            ) : (
                <Offcanvas
                    className="lesson-slides"
                    show={open}
                    onHide={close}
                    placement={block.props.placement}
                    backdrop={block.props.backdrop}
                    aria-labelledby={`${controlId}-title`}
                >
                    <Offcanvas.Header closeButton={block.props.closeButton}>
                        <Offcanvas.Title id={`${controlId}-title`}>
                            {block.props.title}
                        </Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body
                        {...shared}
                        className={`${shared.className ?? ""} lesson-slide`}
                    >
                        {children}
                    </Offcanvas.Body>
                </Offcanvas>
            );
        case "Dropdown":
            return runtime.authoring ? (
                <section {...shared}>
                    <h3 className="h6">{block.props.text}</h3>
                    {children}
                </section>
            ) : (
                <Dropdown
                    key={runtime.revision}
                    {...shared}
                    onSelect={undefined}
                >
                    <Dropdown.Toggle variant={block.props.variant}>
                        {block.props.text}
                    </Dropdown.Toggle>
                    <Dropdown.Menu>{children}</Dropdown.Menu>
                </Dropdown>
            );
        case "Toast":
            return (
                <Toast
                    {...shared}
                    show={runtime.authoring || open}
                    onClose={close}
                    autohide={
                        !runtime.authoring &&
                        runtime.playbackActive &&
                        block.props.autohide
                    }
                    delay={block.props.delay}
                >
                    <Toast.Header closeButton={!runtime.authoring}>
                        <strong className="me-auto">{block.props.title}</strong>
                    </Toast.Header>
                    <Toast.Body>{children}</Toast.Body>
                </Toast>
            );

    }
}
function renderPracticeBlock({ block, shared, runtime, controlId }: Readonly<{
    block: Extract<InteractiveBlock, { type: "PracticeInput" | "PracticeSelect" | "PracticeCheck" | "PracticeRange" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
    controlId: string;
}>) {
    switch (block.type) {
        case "PracticeInput":
            return (
                <Form.Group
                    key={runtime.revision}
                    {...shared}
                    controlId={controlId}
                >
                    <Form.Label>{block.props.label}</Form.Label>
                    <Form.Control
                        as={
                            block.props.type === "textarea"
                                ? "textarea"
                                : "input"
                        }
                        type={
                            block.props.type === "textarea"
                                ? undefined
                                : block.props.type
                        }
                        defaultValue={block.props.defaultValue}
                        placeholder={block.props.placeholder}
                        required={block.props.required}
                        disabled={block.props.disabled}
                    />
                </Form.Group>
            );
        case "PracticeSelect":
            return (
                <Form.Group
                    key={runtime.revision}
                    {...shared}
                    controlId={controlId}
                >
                    <Form.Label>{block.props.label}</Form.Label>
                    <Form.Select
                        defaultValue={block.props.defaultValue}
                        required={block.props.required}
                        disabled={block.props.disabled}
                    >
                        {(block.props.options ?? []).map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                                disabled={option.disabled}
                            >
                                {option.label}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>
            );
        case "PracticeCheck":
            return (
                <Form.Check
                    key={runtime.revision}
                    {...shared}
                    id={controlId}
                    type={block.props.type}
                    label={block.props.label}
                    defaultChecked={block.props.defaultChecked}
                    disabled={block.props.disabled}
                    name={`${runtime.scopeId}-${block.props.name || block.props.id}`}
                />
            );
        case "PracticeRange":
            return (
                <Form.Group
                    key={runtime.revision}
                    {...shared}
                    controlId={controlId}
                >
                    <Form.Label>{block.props.label}</Form.Label>
                    <Form.Range
                        min={block.props.min}
                        max={block.props.max}
                        step={block.props.step}
                        defaultValue={block.props.defaultValue}
                        disabled={block.props.disabled}
                    />
                </Form.Group>
            );

    }
}
function renderContentBlock({ block, children, shared, runtime, media }: Readonly<{
    block: Extract<InteractiveBlock, { type: "Breadcrumb" | "BreadcrumbItem" | "Video" | "Audio" | "Embed" }>;
    children: ReactNode;
    shared: BlockSurface;
    runtime: InteractiveRuntime;
    media: { current: HTMLMediaElement | null };
}>) {
    switch (block.type) {
        case "Breadcrumb":
            return <Breadcrumb {...shared}>{children}</Breadcrumb>;
        case "BreadcrumbItem":
            return (
                <Breadcrumb.Item
                    {...shared}
                    href={
                        runtime.authoring
                            ? undefined
                            : safeBootstrapUrl(block.props.href ?? "")
                    }
                    active={block.props.active}
                >
                    {block.props.text}
                </Breadcrumb.Item>
            );
        case "Video":
        case "Audio": {
            const MediaElement = block.type === "Video" ? "video" : "audio";
            return (
                <MediaElement
                    key={runtime.revision}
                    {...shared}
                    className={`${shared.className ?? ""} lesson-slide-${MediaElement}`}
                    ref={(node) => {
                        media.current = node;
                        shared.ref?.(node);
                    }}
                    src={safeBootstrapUrl(block.props.src ?? "", false)}
                    poster={
                        block.type === "Video"
                            ? safeBootstrapUrl(block.props.poster ?? "", false)
                            : undefined
                    }
                    controls={block.props.controls}
                    autoPlay={!runtime.authoring && runtime.playbackActive && block.props.autoPlay}
                    muted={block.props.muted}
                    loop={block.props.loop}
                    preload="metadata"
                    aria-label={block.props.ariaLabel || block.type}
                >
                    <track
                        kind="captions"
                        src={safeBootstrapUrl(block.props.captionsSrc ?? "", false)}
                        srcLang={block.props.captionsLanguage}
                        label={block.props.captionsLabel}
                    />
                </MediaElement>
            );
        }
        case "Embed":
            return (
                <iframe
                    {...shared}
                    src={safeEmbedUrl(block.props.src ?? "")}
                    title={block.props.title}
                    allowFullScreen={block.props.allowFullScreen}
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                />
            );
    }
}

function overlayPlacement(placement: "top" | "bottom" | "start" | "end" | undefined) {
    if (placement === "start") return "left";
    if (placement === "end") return "right";
    return placement;
}
function safeEmbedUrl(value: string): string | undefined {
    try {
        const url = new URL(value);
        return !url.username &&
            !url.password &&
            !url.port &&
            !url.hash &&
            url.protocol === "https:" &&
            ((url.hostname === "www.youtube-nocookie.com" &&
                url.pathname.startsWith("/embed/")) ||
                (url.hostname === "player.vimeo.com" &&
                    url.pathname.startsWith("/video/")))
            ? url.href
            : undefined;
    } catch {
        return undefined;
    }
}
