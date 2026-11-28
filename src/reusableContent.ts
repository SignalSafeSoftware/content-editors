import { authoringUuid } from "@signalsafe/content-editor-react/authoringUuid";
import type { LessonSlideDocumentInput, LessonSlide, PuckSlideContentInput } from "./contracts/types.gen";
import { zPuckSlideContentInput } from "./contracts/zod.gen";
import { blockFamily, duplicateBlocks } from "@signalsafe/content-editor-react/authoringActions";
import { layoutParent } from "@signalsafe/content-editor-react/layout";
function detached<Props extends { id: string; parentId?: string | null }>(
    props: Props,
): Omit<Props, "parentId"> {
    const { parentId: _parent, ...rest } = props;
    return rest;
}
const OWNERS: Readonly<Record<string, readonly string[]>> = {
    Column: ["Row"],
    AccordionItem: ["Accordion"],
    Tab: ["Tabs"],
    CarouselItem: ["Carousel"],
    DropdownItem: ["Dropdown"],
    BreadcrumbItem: ["Breadcrumb"],
    TableCaption: ["Table"],
    TableHead: ["Table"],
    TableBody: ["Table"],
    TableFoot: ["Table"],
    TableRow: ["Table", "TableBody"],
    TableHeader: ["Table", "TableBody", "TableRow"],
    TableCell: ["Table", "TableBody", "TableRow"],
    ListGroupItem: ["ListGroup"],
    CardHeader: ["Card"],
    CardBody: ["Card"],
    CardFooter: ["Card"],
    CardImage: ["Card"],
    CardImageOverlay: ["Card"],
    CardTitle: ["Card"],
    CardSubtitle: ["Card"],
    CardText: ["Card"],
    CardLink: ["Card"],
    Figcaption: ["Figure"],
    Cite: ["Blockquote"],
};
/** Copy a complete subtree, rebuilding required owners instead of retaining foreign parents. */
export function copyComponent(
    source: PuckSlideContentInput,
    target: PuckSlideContentInput,
    id: string,
): PuckSlideContentInput | null {
    const family = blockFamily(source.content, id);
    const original = family.find((block) => block.props.id === id);
    if (!original) return null;
    const copies = duplicateBlocks(family, undefined, true);
    const rootIndex = family.indexOf(original);
    const copy = copies[rootIndex];
    const owners = OWNERS[copy.type] ?? [];
    const ownerIds = owners.map(() => authoringUuid());
    const ownerId = ownerIds.at(-1);
    const wrappers = owners.map((type, index) => ({
        type,
        props: {
            id: ownerIds[index],
            ...(index ? { parentId: ownerIds[index - 1] } : {}),
            ...(type === "Row" ? { gap: 3, alignment: "stretch" } : {}),
        },
    }));
    const rootProps = ownerId ? { ...copy.props, parentId: ownerId }
        : layoutParent(copy) ? detached(copy.props) : copy.props;
    const copiedContent = copies.map((block, index) =>
        index === rootIndex ? { ...block, props: rootProps } : block,
    );
    return target.content.length + copies.length + wrappers.length > 100
        ? null
        : zPuckSlideContentInput.parse({
              ...target,
              content: [...target.content, ...wrappers, ...copiedContent],
          });
}

/** Copy into an existing slide or append a new one, preserving the source and authored order. */
export function copyComponentToSlide(
    document: LessonSlideDocumentInput,
    slide: LessonSlide,
    data: PuckSlideContentInput,
    componentId: string,
    targetId: string,
):
    | string
    | {
          slides: LessonSlide[];
          content: LessonSlideDocumentInput['content'];
          index: number;
          copiedId: string;
      } {
    if (!targetId && document.lesson.slides.length >= 100)
        return 'This lesson already has 100 slides.';
    const destination = document.lesson.slides.find((item) => item.id === targetId);
    if (targetId && !destination) return 'The destination slide is unavailable.';
    const id = destination?.id ?? authoringUuid();
    const target = destination
        ? document.content[id]
        : {
              ...data,
              content: [],
              root: {
                  props: {
                      ...data.root.props,
                      title: 'Copied content',
                      simulator: {
                          visible: false,
                          size: 'medium' as const,
                          position: 'right' as const,
                      },
                  },
              },
          };
    if (!target) return 'The destination slide is unavailable.';
    const next = copyComponent(data, target, componentId);
    if (!next)
        return 'The copy would exceed the destination’s 100-component limit, or the source is unavailable.';
    const slides = destination
        ? document.lesson.slides
        : [
              ...document.lesson.slides,
              { ...slide, id, title: 'Copied content', body: '', note: '', events: [] },
          ];
    // A successful copy always appends its nonempty family, optionally preceded by required owners.
    const copied = next.content[target.content.length] as PuckSlideContentInput['content'][number];
    return {
        slides,
        content: { ...document.content, [id]: next },
        index: slides.findIndex((item) => item.id === id),
        copiedId: copied.props.id,
    };
}
