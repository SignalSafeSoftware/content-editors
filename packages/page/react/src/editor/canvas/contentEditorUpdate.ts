import type { CanvasBlock as ComponentData, CanvasConfig as Config, CanvasData as Data } from './ContentEditor';
import { canvasTree } from './canvasTree';
type RootData = Data['root'];
type Selector = { index: number; zone?: string } | null;
export type ContentEditorAction = { recordHistory: false } & (
    | { type: 'replace'; destinationZone: string; destinationIndex: number; data: ComponentData }
    | { type: 'replaceRoot'; root: RootData }
    | { type: 'setData'; data: (current: Data) => Data }
);
import { assertContentEditorInput } from './contentEditorInput';

/** Compare saved JSON semantics while ignoring object key order, in configured slots. */
export function serialized(value: unknown): string | undefined {
    return JSON.stringify(value, (_key, child: unknown) => {
        if (child !== null && typeof child === 'object' && !Array.isArray(child)) {
            const entries = new Map<string, unknown>(Object.entries(child));
            // Canonical JSON uses UTF-16 key order; locale collation can equate distinct keys.
            return Object.fromEntries([...entries.keys()].sort((left, right) => Number(left > right) - Number(left < right)).map(key => [key, entries.get(key)]));
        }
        return child;
    });
}

export function describe(data: Data, config: Config) {
    const tree = canvasTree(data, config);
    const slots = Array.from(tree.slots, ([name, slot]) => [name, slot.items.map(item => [item.type, item.props.id])] as const);
    const { root: _root, content: _content, zones: _zones, ...metadata } = data;
    return { ...tree, shape: serialized({ slots: Object.fromEntries(slots), metadata }) };
}

function rootCanBeReplaced(previous: ReturnType<typeof canvasTree>['root'], next: ReturnType<typeof canvasTree>['root']): boolean {
    const { props: _previousProps, readOnly: _previousReadOnly, ...previousMetadata } = previous;
    const { props: _nextProps, readOnly: _nextReadOnly, ...nextMetadata } = next;
    return serialized(previousMetadata) === serialized(nextMetadata)
        && Object.keys(previous.props).every(key => Object.hasOwn(next.props, key));
}

/** Choose one supported engine action; a controlled synchronization never records engine history. */
export function contentEditorUpdate(
    current: Data,
    next: Data,
    config: Config,
    selectorForId: (id: string) => Selector | undefined,
): ContentEditorAction | null {
    assertContentEditorInput(next, config);
    const before = describe(current, config), after = describe(next, config);
    if (before.unique && after.unique && before.shape === after.shape) {
        const changed = [...after.nodes].filter(([id, node]) => serialized(node) !== serialized(before.nodes.get(id)));
        const rootChanged = serialized(before.root) !== serialized(after.root);
        if (!rootChanged && changed.length === 0) return null;
        if (changed.length === 0 && rootCanBeReplaced(before.root, after.root)) {
            return { type: 'replaceRoot', root: next.root, recordHistory: false };
        }
        if (!rootChanged && changed.length === 1) {
            const update = singleNodeUpdate(changed[0], after.originals, selectorForId);
            if (update) return update;
        }
    }
    // Imports, structural/history restores and multiple-node edits are one intentional bulk
    // transaction. The functional public API still walks the complete document; it is not an
    // atomic optimization. An explicit empty zones map clears previously authored legacy zones.
    return { type: 'setData', data: () => ({ ...next, zones: next.zones ?? {} }), recordHistory: false };
}

function singleNodeUpdate(entry: [string, ComponentData] | undefined, nodes: Map<string, ComponentData>,
    selectorForId: (id: string) => Selector | undefined): ContentEditorAction | undefined {
    const selector = entry && selectorForId(entry[0]);
    const node = entry && nodes.get(entry[0]);
    if (selector && node) return { type: 'replace', destinationIndex: selector.index, destinationZone: selector.zone ?? 'root:default-zone', data: node, recordHistory: false };
    return undefined;
}
