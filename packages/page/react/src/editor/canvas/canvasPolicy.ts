import type { CanvasConfig, CanvasData } from './ContentEditor';
import type { CanvasResolution } from './canvasResolvers';
import { slotLocked, type CanvasTree } from './canvasTree';
import { describe, serialized } from './contentEditorUpdate';

type Permissions = CanvasResolution['getPermissions'];

/** A read-only slot protects the whole subtree, including moves in either direction. */
export function protectTree(tree: CanvasTree, permissions: Permissions) {
    const locked = new Set(tree.locked);
    const protectedIds = new Set<string>();
    const slots = new Map(tree.slots);
    for (const [name, slot] of slots) {
        const owner = slot.parents.at(-1) ?? 'root';
        const parent = owner === 'root' ? tree.root : tree.originals.get(owner)!;
        const blocked = protectedIds.has(owner) || !permissions(owner).edit || slotLocked(slot, parent, tree.root);
        if (blocked) slots.set(name, {...slot, blocked});
        for (const {props: {id}} of slot.items) {
            const rights = permissions(id);
            if (blocked || !rights.edit) protectedIds.add(id);
            if (blocked || !rights.drag || !rights.edit) locked.add(id);
        }
    }
    return {...tree, slots, locked, protectedIds};
}

type RecordData = { props: Record<string, unknown>; readOnly?: Record<string, boolean> };
function editable(before: RecordData, after: RecordData, allowed: boolean) {
    const {props, ...rest} = before;
    const {props: next, ...metadata} = after;
    if (serialized(rest) !== serialized(metadata)) return false;
    for (const key of new Set([...Object.keys(props), ...Object.keys(next)])) {
        if (allowed && key !== 'id' && key !== 'parentId' && !before.readOnly?.[key]) continue;
        if (Object.hasOwn(props, key) !== Object.hasOwn(next, key) || serialized(props[key]) !== serialized(next[key])) return false;
    }
    return true;
}

/** Raw edits are property proposals only. Structure belongs to the host and the checked move command. */
export function canEdit(current: CanvasData, value: CanvasData, config: CanvasConfig, tree: ReturnType<typeof protectTree>, rootEditable: boolean) {
    const before = describe(current, config);
    const after = describe(value, config);
    if (!rootEditable || !before.unique || !after.unique || before.shape !== after.shape || before.nodes.has('root')) return false;
    if (!editable(before.root, after.root, true)) return false;
    for (const [id, node] of before.nodes) {
        if (!editable(node, after.nodes.get(id)!, !tree.protectedIds.has(id))) return false;
    }
    return true;
}
