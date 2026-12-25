import type { CanvasBlock, CanvasConfig, CanvasData, CanvasSlot, Fields, SlotField } from './ContentEditor';

type Values = Record<string, unknown>;
type SlotVisitor = (path: string[], items: CanvasSlot, field: SlotField) => unknown;

/** Only schema-declared slots can be interpreted as components. Keep keys literal. */
export function projectFields(props: Values, fields: Fields, slot: SlotVisitor, path: string[] = []): Values {
    const result: Values = { __proto__: null, ...props };
    for (const [name, field] of Object.entries(fields)) {
        const value = result[name];
        const next = [...path, name];
        if (field?.type === 'slot') {
            result[name] = slot(next, (value ?? []) as CanvasSlot, field);
        } else if (field?.type === 'object' && value && typeof value === 'object') {
            result[name] = projectFields(value as Values, field.objectFields, slot, next);
        } else if (field?.type === 'array' && Array.isArray(value)) {
            result[name] = value.map((row: Values, index) => projectFields(row, field.arrayFields, slot, [...next, String(index)]));
        }
    }
    return { ...result };
}

export function slotLocked({ name, parents, blocked }: Location, parent: CanvasData['root'], root: CanvasData['root']) {
    if (blocked) return true;
    if (name.startsWith('zone:')) {
        const owner = parents.at(-1) ?? 'root';
        return Boolean(root.readOnly?.[name] || parent.readOnly?.[name.slice(owner.length + 6)]);
    }
    return Boolean(parent.readOnly?.[name.startsWith('[') ? JSON.parse(name)[1] : name]);
}

function zoneOwner(slot: Location, originals: Map<string, CanvasBlock>) {
    if (!slot.name.startsWith('zone:')) return slot.parents.at(-1);
    const zone = slot.name.slice(5);
    const matches = [...zone.matchAll(/:/g)].map(match => zone.slice(0, match.index))
        .filter(id => id === 'root' || originals.has(id));
    return matches.length === 1 ? matches[0] : undefined;
}

// Legacy zones live outside the slot tree. Resolve owner IDs before propagating
// permissions, regardless of key order. Colons can be part of either identifier.
function attachZones(slots: Map<string, Location>, originals: Map<string, CanvasBlock>) {
    const paths = new Map<string, string[]>([['root', []]]);
    const children = new Map<string, Location[]>();
    const pending = new Set<Location>();
    for (const [name, slot] of slots) {
        if (!slot.legacy) {
            for (const {props: {id}} of slot.items) paths.set(id, [...slot.parents, id]);
            continue;
        }
        slots.delete(name);
        pending.add(slot);
        const owner = zoneOwner(slot, originals);
        if (owner !== undefined) {
            const group = children.get(owner) ?? [];
            group.push(slot);
            children.set(owner, group);
        }
    }
    // Map iteration includes newly discovered zone descendants.
    for (const [owner, parents] of paths) {
        for (const slot of children.get(owner) ?? []) {
            slots.set(slot.name, {...slot, parents});
            pending.delete(slot);
            for (const {props: {id}} of slot.items) paths.set(id, [...parents, id]);
        }
    }
    // Retain orphaned, ambiguous or cyclic zone data without granting authority.
    for (const slot of pending) slots.set(slot.name, {...slot, blocked: true, unresolved: true});
}

export type Location = { name: string; items: CanvasSlot; parents: string[]; legacy: boolean; field: SlotField; blocked?: boolean; unresolved?: boolean };
export function canvasTree(data: CanvasData, config: CanvasConfig) {
    const nodes = new Map<string, CanvasBlock>();
    const originals = new Map<string, CanvasBlock>();
    const slots = new Map<string, Location>();
    const locked = new Set<string>();
    let unique = true;
    function fields(props: Values, schema: Fields, parents: string[], legacy = false) {
        return projectFields(props, schema, (path, items, field) => {
            add(JSON.stringify([parents.at(-1), ...path]), items, parents, legacy, field);
            return [];
        });
    }
    function add(name: string, items: CanvasSlot, parents: string[], legacy = false, field?: SlotField) {
        slots.set(name, { name, items, parents, legacy, field: field ?? { type: 'slot' } });
        for (const item of items) {
            const { id } = item.props;
            if (originals.has(id)) unique = false;
            originals.set(id, item);
            const definition = config.components[item.type];
            if (definition?.permissions?.drag === false) locked.add(id);
            const own = fields({ ...definition?.defaultProps, ...item.props }, definition?.fields ?? {}, [...parents, id], legacy);
            nodes.set(id, { ...item, props: { ...own, id } });
        }
    }
    const props = fields({ ...config.root?.defaultProps, ...(data.root.props ?? data.root) }, config.root?.fields ?? {}, []);
    add('content', data.content, []);
    for (const [zone, items] of Object.entries(data.zones ?? {})) add('zone:' + zone, items, [], true);
    if (data.zones) attachZones(slots, originals);
    return { nodes, originals, slots, unique, locked, root: { ...data.root, props } };
}

export type CanvasTree = ReturnType<typeof canvasTree>;

/** A destination is the gap before an existing item, or the gap at the end. */
export function allowsMove(tree: CanvasTree, id: string, slot: Location) {
    const item = tree.originals.get(id);
    if (!item || !tree.unique || tree.locked.has(id) || slot.blocked || slot.parents.includes(id)) return false;
    const { allow, disallow } = slot.field;
    return !disallow?.includes(item.type) && (!allow || allow.includes(item.type)) && (!slot.legacy || slot.items.includes(item));
}

export function destinations(tree: CanvasTree, id: string) {
    const item = tree.originals.get(id);
    const result: { name: string; index: number; label: string }[] = [];
    if (!item || !tree.unique || tree.locked.has(id)) return result;
    for (const slot of tree.slots.values()) {
        if (!allowsMove(tree, id, slot)) continue;
        const {name, items} = slot;
        const source = items.indexOf(item);
        for (let index = 0; index <= items.length; index++) {
            if (source >= 0 && (index === source || index === source + 1)) continue;
            const before = items[index];
            const label = before ? 'Before ' + before.props.id : 'End of ' + name;
            result.push({ name, index, label });
        }
    }
    return result;
}

export function moveItem(data: CanvasData, config: CanvasConfig, tree: CanvasTree, id: string, name: string, index: number) {
    const source = tree.originals.get(id);
    if (!source || !destinations(tree, id).some(target => target.name === name && target.index === index)) return;
    function project(parent: string | null, props: Values, fields: Fields = {}) {
        return projectFields(props, fields, (path, items) => reorder(JSON.stringify([parent, ...path]), items));
    }
    function reorder(key: string, items: CanvasSlot): CanvasSlot {
        const entries = items.slice();
        if (key === name && source) entries.splice(index, 0, source);
        const original = items.findIndex(item => item.props.id === id);
        if (original >= 0) entries.splice(original + Number(key === name && index <= original), 1);
        return entries.map(item => {
            const { props } = item;
            const definition = config.components[item.type];
            const projected = project(props.id, { ...definition?.defaultProps, ...props }, definition?.fields);
            return { ...item, props: { ...projected, id: props.id } };
        });
    }
    const result = { ...data, content: reorder('content', data.content) };
    const rootProps = { ...config.root?.defaultProps, ...(data.root.props ?? data.root) };
    result.root = { ...data.root, props: project(null, rootProps, config.root?.fields) };
    if (data.zones) result.zones = Object.fromEntries(Object.entries(data.zones).map(([zone, items]) => [zone, reorder('zone:' + zone, items)]));
    return result;
}
