import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CanvasBlock, CanvasConfig, CanvasData, Fields } from './ContentEditor';
import { canvasTree, slotLocked, type CanvasTree } from './canvasTree';

export type ResolveTrigger = 'insert' | 'replace' | 'load' | 'force' | 'move';
export type CanvasPermissions = { drag: boolean; edit: boolean; insert: boolean; delete: boolean; duplicate: boolean };
type Values = Record<string, unknown>;
type Awaitable<T> = T | Promise<T>;
type Item<Props> = { type: string; props: Props & { id: string }; readOnly?: Record<string, boolean> };
type Common<Props> = { changed: Record<string, boolean>; lastData: Item<Props> | null; parent: CanvasBlock | null };
type AppState = { data: CanvasData; ui: { itemSelector: { zone: string; index: number } | null } };
export type CanvasResolvers<Props extends object> = {
    metadata?: Values;
    permissions?: Partial<CanvasPermissions>;
    resolvePermissions?(item: Item<Props>, params: Common<Props> & {
        permissions: CanvasPermissions; lastPermissions: Partial<CanvasPermissions> | null; appState: AppState;
    }): Awaitable<Partial<CanvasPermissions>>;
    resolveFields?(item: Item<Props>, params: Common<Props> & {
        fields: Fields<Props>; lastFields: Fields<Props>; metadata: Values; appState: AppState;
    }): Awaitable<Fields<Props>>;
    resolveData?(item: Item<Props>, params: Common<Props> & {
        metadata: Values; root: CanvasData['root']; trigger: ResolveTrigger;
    }): Awaitable<{ props?: Partial<Props> & { id?: string }; readOnly?: Record<string, boolean> }>;
};
export type CanvasResolution = {
    isActive(): boolean;
    getPermissions(id: string): CanvasPermissions;
    getFields(id: string): Fields;
    resolveDataById(id: string, trigger?: ResolveTrigger): Promise<void>;
    refreshPermissions(id: string): Promise<void>;
    resolutionError: string | null;
};
type Input = {
    data: CanvasData;
    config: CanvasConfig;
    tree: CanvasTree;
    selectedId: string | null;
    rejectionRevision: number;
    inspectFields?: boolean;
    onResolve(next: CanvasData): void;
};

type Definition = CanvasResolvers<Values> & { fields?: Fields };
type Entry = {
    item: CanvasBlock;
    definition: Definition;
    parent: CanvasBlock | null;
    selector: AppState['ui']['itemSelector'];
    locked: boolean;
};
type Batch = {
    config: CanvasConfig;
    entries: Map<string, Entry>;
    permissions: Map<string, CanvasPermissions>;
    selected: string;
    fields: Fields;
    revision: number;
    proposed?: string;
};
type Request = { id: string; trigger?: ResolveTrigger };

const DENIED: CanvasPermissions = { drag: false, edit: false, insert: false, delete: false, duplicate: false };
const DEFAULTS = { ...DENIED, drag: true, edit: true };
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function check(valid: unknown): asserts valid {
    if (!valid) throw new TypeError('Invalid canvas resolution.');
}

function record(value: unknown): asserts value is Values {
    check(value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype);
    for (const key of Object.keys(value)) {
        check(!['__proto__', 'constructor', 'prototype'].includes(key));
    }
}

export function validateValue(value: unknown) {
    if (value === null || typeof value === 'string' || typeof value === 'boolean' || Number.isFinite(value)) return;
    if (Array.isArray(value)) {
        check(Object.keys(value).length === value.length);
        for (const child of value) validateValue(child);
    } else {
        record(value);
        for (const child of Object.values(value)) validateValue(child);
    }
}

function permissions(base: CanvasPermissions, result: Partial<CanvasPermissions>) {
    record(result);
    for (const [name, value] of Object.entries(result)) check(Object.hasOwn(DEFAULTS, name) && typeof value === 'boolean');
    return { ...DENIED, edit: base.edit && result.edit !== false, drag: base.drag && result.drag !== false };
}

function entries({ data, tree, config }: Pick<Input, 'data' | 'tree' | 'config'>) {
    check(tree.unique && !tree.originals.has('root'));
    const root = { ...data.root, type: 'root', props: { ...data.root.props, id: 'root' } };
    const result = new Map<string, Entry>();
    result.set('root', { item: root, definition: config.root ?? {}, parent: null, selector: null, locked: false });
    for (const slot of tree.slots.values()) {
        const { name, parents, items } = slot;
        const parent = tree.originals.get(parents.at(-1) ?? '') ?? root;
        const locked = slotLocked(slot, parent, root);
        const zone = name === 'content' ? 'root:default-zone' : name;
        items.forEach((item, index) => {
            const definition = config.components[item.type];
            if (!definition || !Object.hasOwn(config.components, item.type)) return;
            result.set(item.props.id, { item, definition, parent, selector: { zone, index }, locked });
        });
    }
    return result;
}

function common(entry: Entry, last: Entry | undefined) {
    const props = entry.item.props;
    const changed = Object.fromEntries(Object.keys(props).map(key => [key, !same(props[key], last?.item.props[key])]));
    return structuredClone({ changed, parent: entry.parent, lastData: last?.item ?? null });
}

function triggerFor(entry: Entry, last: Entry | undefined, previous?: Batch): ResolveTrigger | undefined {
    if (!previous) return 'load';
    if (last?.item.type !== entry.item.type) return 'insert';
    if (!same(entry.selector, last.selector)) return 'move';
    if (!same(entry.item, last.item)) return 'replace';
    return undefined;
}

// Field definitions may contain trusted render functions. Keep those references,
// while giving each callback a detached copy of the mutable descriptors.
function descriptors<T>(value: T): T {
    if (Array.isArray(value)) return value.map(descriptors) as T;
    if (value && typeof value === 'object') {
        record(value);
        return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, descriptors(child)])) as T;
    }
    return value;
}

function structural(field: Fields[string]): boolean {
    if (field?.type === 'object') return Object.values(field.objectFields).some(structural);
    if (field?.type === 'array') return Object.values(field.arrayFields).some(structural);
    return field?.type === 'slot';
}

function validateFields(result: Fields, original: Fields) {
    record(result);
    for (const key of new Set([...Object.keys(original), ...Object.keys(result)])) {
        const field = result[key];
        if (Object.hasOwn(result, key)) {
            check(field);
            record(field);
            check(['text', 'textarea', 'richtext', 'number', 'radio', 'select', 'object', 'array', 'custom', 'slot'].includes(field.type));
        }
        if (structural(original[key]) || structural(field)) check(same(field, original[key]));
    }
    return descriptors(result);
}

function applyPatch(entry: Entry, target: CanvasData['root'], patch: { props?: Values; readOnly?: Record<string, boolean> }) {
    record(patch);
    const { props = {}, readOnly = {} } = patch;
    record(props);
    record(readOnly);
    const current = entry.item;
    for (const [key, value] of Object.entries(props)) {
        validateValue(value);
        if (same(value, current.props[key])) continue;
        check(key !== 'id' && key !== 'parentId' && !current.readOnly?.[key] && !structural(entry.definition.fields?.[key]));
        target.props = { ...target.props, [key]: structuredClone(value) };
    }
    for (const [key, value] of Object.entries(readOnly)) {
        check(typeof value === 'boolean' && (value || !current.readOnly?.[key]));
        target.readOnly = { ...target.readOnly, [key]: value };
    }
}

function authority(entry: Entry, inherited: Map<string, CanvasPermissions>) {
    const parent = entry.parent ? inherited.get(entry.parent.props.id) ?? DENIED : DEFAULTS;
    return permissions(entry.locked ? DENIED : parent, entry.definition.permissions ?? {});
}

function staticPermissions(input: Input) {
    const result = new Map<string, CanvasPermissions>();
    if (!input.tree.unique || input.tree.originals.has('root')) return result;
    for (const [id, entry] of entries(input)) result.set(id, authority(entry, result));
    return result;
}

function resolveTrigger(request: Request | undefined, id: string, entry: Entry, history: Batch | undefined, reset: boolean) {
    if (request) return request.id === id ? request.trigger : undefined;
    if (!reset) return triggerFor(entry, history?.entries.get(id), history);
}

async function resolveInspector(input: Input, result: Batch, previous: Batch | undefined, appState: () => AppState) {
    const { entries: nodes, selected } = result;
    const current = nodes.get(selected)!;
    const { fields = {}, resolveFields, metadata } = current.definition;
    if (input.inspectFields && resolveFields && result.permissions.get(selected)!.edit) {
        const last = previous?.selected === selected ? previous : undefined;
        result.fields = validateFields(await resolveFields(structuredClone(current.item), {
            ...common(current, last?.entries.get(selected)), fields: descriptors(fields), lastFields: descriptors(last?.fields ?? fields),
            metadata: structuredClone(metadata ?? {}), appState: appState(),
        }), fields);
    } else result.fields = fields;
}

async function resolveProposals(input: Input, result: Batch, previous: Batch | undefined,
    proposals: Map<string, ResolveTrigger>, active: () => boolean) {
    const { config, data } = input;
    const nodes = result.entries;
    if (!proposals.size) return { result, next: data };
    const next = structuredClone(data);
    const targets = canvasTree(next, config).originals;
    for (const [id, trigger] of proposals) {
        const entry = nodes.get(id)!;
        const patch = await entry.definition.resolveData!(structuredClone(entry.item), {
            ...common(entry, previous?.entries.get(id)), trigger, root: structuredClone(data.root),
            metadata: structuredClone(entry.definition.metadata ?? {}),
        });
        if (!active()) return;
        const target = id === 'root' ? next.root : targets.get(id)!;
        check(target !== entry.item); // Never mutate a configured default slot.
        applyPatch(entry, target, patch);
    }
    if (!same(next, data)) {
        // A parent resolving in the same transaction can tighten a slot lock.
        // Recheck the resulting tree before proposing any descendant changes.
        const allowed = staticPermissions({ ...input, data: next, tree: canvasTree(next, config) });
        for (const id of proposals.keys()) check(allowed.get(id)?.edit);
        result.proposed = JSON.stringify(next);
    }
    return { result, next };
}

async function evaluate(input: Input, history: Batch | undefined, request: Request | undefined, active: () => boolean) {
    const { config, data, selectedId, rejectionRevision } = input;
    // Keep command history for echo detection, but never pass another configuration's data to callbacks.
    const previous = history?.config === config ? history : undefined;
    const selected = selectedId || 'root';
    const nodes = entries(input);
    const selector = nodes.get(selected)!.selector;
    const result: Batch = { config, entries: nodes, permissions: new Map(), selected, fields: {}, revision: rejectionRevision };
    const appState = () => structuredClone({ data, ui: { itemSelector: selector } });
    const proposals = new Map<string, ResolveTrigger>();
    // Neither echoing an accepted proposal nor rejecting one is another edit.
    const reset = !!history && (history.revision !== rejectionRevision || history.proposed === JSON.stringify(data));
    for (const [id, entry] of nodes) {
        const { item, definition } = entry;
        const last = previous?.entries.get(id);
        let rights = authority(entry, result.permissions);
        if (definition.resolvePermissions) {
            const decision = await definition.resolvePermissions(structuredClone(item), {
                ...common(entry, last), permissions: { ...rights }, lastPermissions: structuredClone(previous?.permissions.get(id) ?? null),
                appState: appState(),
            });
            if (!active()) return;
            rights = permissions(rights, decision);
        }
        result.permissions.set(id, rights);
        const trigger = resolveTrigger(request, id, entry, history, reset);
        if (trigger && definition.resolveData && rights.edit) proposals.set(id, trigger);
    }
    await resolveInspector(input, result, previous, appState);
    if (!active()) return;
    return resolveProposals(input, result, previous, proposals, active);
}

const dynamic = (definition: Definition) => definition.resolveData || definition.resolvePermissions || definition.resolveFields;
const errorMessage = 'Canvas settings could not be resolved. Editing is unavailable.';

export function useCanvasResolvers({ data, config, tree, selectedId, rejectionRevision, inspectFields = true, onResolve }: Input): CanvasResolution {
    const input = useMemo(() => ({ data, config, tree, selectedId, rejectionRevision, inspectFields, onResolve }),
        [data, config, tree, selectedId, rejectionRevision, inspectFields, onResolve]);
    const enabled = Boolean(config.root && dynamic(config.root)) || Object.values(config.components).some(dynamic);
    const history = useRef<Batch | undefined>(undefined);
    const fixed = useMemo(() => enabled ? undefined : staticPermissions(input), [enabled, input]);
    type Completion = { input: Input; result?: Batch };
    const running = useRef<{ input: Input; run(request: Request): Promise<void>; completion?: Completion } | undefined>(undefined);
    const [completed, setCompleted] = useState<Completion>();
    // Each committed input owns a generation. Invalidate authority immediately on refresh,
    // including the interval before React commits the pending state.
    useLayoutEffect(() => {
        let generation = 0;
        async function run(request?: Request) {
            const current = ++generation;
            const active = () => current === generation;
            running.current = { input, run };
            if (request) setCompleted(undefined);
            try {
                await Promise.resolve();
                if (!active()) return;
                const batch = await evaluate(input, history.current, request, active);
                if (!active() || !batch) return;
                if (batch.result.proposed) input.onResolve(batch.next);
                if (!active()) return;
                history.current = batch.result;
                const completion = { input, result: batch.result };
                running.current = { input, run, completion };
                setCompleted(completion);
            } catch (error) {
                if (!active()) return;
                const completion = { input };
                running.current = { input, run, completion };
                setCompleted(completion);
                if (request) throw error;
            }
        }
        running.current = { input, run };
        if (enabled) void run();
        else history.current = undefined;
        return () => { generation++; running.current = undefined; };
    }, [input, enabled]);
    const settled = completed?.input === input ? completed : undefined;
    const result = settled?.result;
    const resolved = fixed ?? result?.permissions;
    return useMemo<CanvasResolution>(() => {
        function getPermissions(id: string) {
            return { ...(resolved?.get(id) ?? DENIED) };
        }
        async function request(id: string, trigger?: ResolveTrigger) {
            const live = running.current;
            check(live?.input === input && live.completion === settled && (fixed || settled));
            check(id === 'root' || tree.originals.has(id));
            if (enabled) await live.run(trigger ? { id, trigger } : { id });
        }
        return {
            isActive: () => Boolean(resolved && running.current?.input === input && running.current.completion === settled),
            getPermissions,
            getFields(id) {
                if (!getPermissions(id).edit) return {};
                const definition = id === 'root' ? config.root : config.components[tree.originals.get(id)!.type];
                return descriptors(result?.selected === id ? result.fields : definition?.fields ?? {});
            },
            resolveDataById: (id, trigger = 'force') => request(id, trigger),
            refreshPermissions: id => request(id),
            resolutionError: settled && !result ? errorMessage : null,
        };
    }, [config, enabled, fixed, input, resolved, result, settled, tree]);
}
