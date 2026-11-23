import { authoringUuid } from "./authoringUuid";
import type { PuckSlideContentInput } from "./contracts/types.gen";
import { layoutParent } from "./layout";
import { stripHtmlTags, stripMarkdownLinks } from './authoringText';

type Block = PuckSlideContentInput["content"][number];
export function blockText(text: string): string {
    return stripMarkdownLinks(stripHtmlTags(text))
        .replace(/[#*_`\n]/g, " ")
        .trim();
}
export function blockLabel(block: Block): string {
    let text = "";
    if ("text" in block.props) text = blockText(block.props.text ?? "");
    else if (block.type === "Image") text = block.props.alt || block.props.caption;
    return text ? `${block.type} · ${text.slice(0, 48)}` : block.type;
}
export function blockFamily(blocks: readonly Block[], id: string): Block[] {
    const ids = new Set([id]);
    const visit = (parent: string) => {
        for (const block of blocks) {
            if (layoutParent(block) !== parent || ids.has(block.props.id))
                continue;
            ids.add(block.props.id);
            visit(block.props.id);
        }
    };
    visit(id);
    return blocks.filter((block) => ids.has(block.props.id));
}
export function duplicateBlocks(
    blocks: readonly Block[],
    identities?: ReadonlyMap<string, string>,
    clearExternalTargets = false,
): Block[] {
    const ids = new Map(
        blocks.map((block) => [
            block.props.id,
            identities?.get(block.props.id) ?? authoringUuid(),
        ]),
    );
    // Every lookup here belongs to the same dense source list used to construct ids.
    // Duplicate source identities deliberately share the last generated identity.
    const sourceIdentity = (id: string): string => ids.get(id) as string;
    function clone<BlockType extends Block>(block: BlockType): BlockType {
        const parent = layoutParent(block);
        const props = block.props;
        const keyFor = (owner: string, key: string) => {
            const child = blocks.find(
                (candidate) =>
                    layoutParent(candidate) === owner &&
                    "eventKey" in candidate.props &&
                    candidate.props.eventKey === key,
            );
            return child ? sourceIdentity(child.props.id) : key;
        };
        const target =
            "targetId" in props && typeof props.targetId === "string"
                ? props.targetId
                : undefined;
        const clearTarget = Boolean(
            clearExternalTargets && target && !ids.has(target),
        );
        return {
            ...structuredClone(block),
            props: {
                ...structuredClone(block.props),
                id: sourceIdentity(block.props.id),
                ...(parent ? { parentId: ids.get(parent) ?? parent } : {}),
                ...("eventKey" in props
                    ? { eventKey: sourceIdentity(props.id) }
                    : {}),
                ...("defaultActiveKey" in props && props.defaultActiveKey
                    ? {
                          defaultActiveKey: keyFor(
                              props.id,
                              props.defaultActiveKey,
                          ),
                      }
                    : {}),
                ...(target
                    ? {
                          targetId: clearTarget
                              ? null
                              : (ids.get(target) ?? target),
                      }
                    : {}),
                ...(target && "targetKey" in props && props.targetKey
                    ? {
                          targetKey: clearTarget
                              ? null
                              : keyFor(target, props.targetKey),
                      }
                    : {}),
                ...(clearTarget ? { action: "none" } : {}),
            },
        };
    }
    return blocks.map(clone);
}

/** Reorder complete sibling families without changing identities or hierarchy. */
export function reorderBlocks(
    blocks: readonly Block[],
    sourceId: string,
    targetId: string,
    after = false,
): Block[] {
    const source = blocks.find((block) => block.props.id === sourceId);
    const target = blocks.find((block) => block.props.id === targetId);
    if (
        !source ||
        !target ||
        source === target ||
        layoutParent(source) !== layoutParent(target)
    )
        return [...blocks];
    const moving = blockFamily(blocks, sourceId);
    const movingIds = new Set(moving.map((block) => block.props.id));
    const rest = blocks.filter((block) => !movingIds.has(block.props.id));
    const targetIds = new Set(
        blockFamily(rest, targetId).map((block) => block.props.id),
    );
    const position = after
        ? rest.reduce(
              (last, block, index) =>
                  targetIds.has(block.props.id) ? index + 1 : last,
              0,
          )
        : rest.findIndex((block) => block.props.id === targetId);
    rest.splice(position, 0, ...moving);
    return rest;
}

/** Remove a subtree and neutralize references to its targets and tab keys. */
export function removeBlockFamily(blocks: readonly Block[], id: string): Block[] {
    const removed = new Set(blockFamily(blocks, id).map(block => block.props.id));
    const remaining = blocks.filter(block => !removed.has(block.props.id));
    return remaining.map(block => {
        if (block.type === 'Button' || block.type === 'DropdownItem') {
            const target = block.props.targetId;
            const missingTarget = target && removed.has(target);
            const missingTab = block.props.action === 'select-tab' && !remaining.some(child =>
                child.type === 'Tab' && layoutParent(child) === target &&
                child.props.eventKey === block.props.targetKey && !child.props.disabled);
            if (missingTarget || missingTab) {
                const { targetId: _target, targetKey: _key, ...props } = block.props;
                return {...block, props: {...props, action: 'none'}};
            }
        }
        if ((block.type === 'Accordion' || block.type === 'Tabs' || block.type === 'Carousel') &&
            block.props.defaultActiveKey && !remaining.some(child =>
                layoutParent(child) === block.props.id && 'eventKey' in child.props && child.props.eventKey === block.props.defaultActiveKey)) {
            return {...block, props: {...block.props, defaultActiveKey: ''}};
        }
        return block;
    });
}
