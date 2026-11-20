/** Layout wrappers are stored by identity, preserving existing flat slide documents. */
export function layoutParent(block: { props: { id: string } }): string | undefined {
    return 'parentId' in block.props && typeof block.props.parentId === 'string'
        ? block.props.parentId
        : undefined;
}
export function orderedSlideBlocks<Block extends { props: { id: string } }>(
    blocks: readonly Block[]
): Block[] {
    const seen = new Set<string>();
    const visit = (parent?: string): Block[] =>
        blocks
            .filter((block) => layoutParent(block) === parent && !seen.has(block.props.id))
            .flatMap((block) => {
                if (seen.has(block.props.id)) return [];
                seen.add(block.props.id);
                return [block, ...visit(block.props.id)];
            });
    // Invalid detached/cyclic input must never hang or silently discard authored blocks.
    const ordered = visit();
    for (const block of blocks) {
        if (seen.has(block.props.id)) continue;
        seen.add(block.props.id);
        ordered.push(block, ...visit(block.props.id));
    }
    return ordered;
}
