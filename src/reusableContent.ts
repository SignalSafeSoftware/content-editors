import { authoringUuid } from "./authoringUuid";
import type { PuckSlideContentInput } from "./contracts/types.gen";
import { zPuckSlideContentInput } from "./contracts/zod.gen";
import { blockFamily, duplicateBlocks } from "./authoringActions";
import { layoutParent } from "./layout";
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
    if (!copy) return null;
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
    let rootProps = copy.props;
    if (ownerId) rootProps = { ...copy.props, parentId: ownerId };
    else if (layoutParent(copy)) rootProps = detached(copy.props);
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
