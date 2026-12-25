import { createContext, useContext, useCallback, useMemo, useState, type ElementType, type ReactNode } from 'react';
import { assertContentEditorInput } from './contentEditorInput';
import { allowsMove, canvasTree, moveItem } from './canvasTree';
import { useCanvasResolvers, validateValue, type CanvasResolution, type CanvasResolvers } from './canvasResolvers';
import { canEdit, protectTree } from './canvasPolicy';
import { CanvasCommit, CanvasStore, createCanvasStore } from './canvasStore';
import { CanvasSurface } from './CanvasSurface';

export type CanvasComponents = Record<string, Record<string, unknown>>;
export type CanvasBlock<C extends object = CanvasComponents> = C extends object ? {
    [K in keyof C & string]: { type: K; props: C[K] & { id: string }; readOnly?: Record<string, boolean> };
}[keyof C & string] : never;
export type CanvasSlot<C extends object = CanvasComponents> = CanvasBlock<C>[];
export type CanvasData<C extends object = CanvasComponents, R extends object = Record<string, unknown>> = C extends object ? {
    root: { props?: R; readOnly?: Record<string, boolean> };
    content: CanvasSlot<C>;
    zones?: Record<string, CanvasSlot<C>>;
} : never;
export type CanvasSlotComponent = (options?: { as?: ElementType; [key: string]: unknown }) => ReactNode;
export type CanvasContext = {
    isEditing: boolean;
    dragRef: ((node: HTMLElement | null) => void) | null;
    metadata: Record<string, unknown>;
    renderDropZone(options: { zone: string }): ReactNode;
};
export type CustomField<Value> = {
    type: 'custom';
    label?: string;
    render(input: { field: CustomField<Value>; name: string; id: string; value: Value; onChange(value: Value): void }): ReactNode;
};
export type SlotField = { type: 'slot'; allow?: readonly string[]; disallow?: readonly string[] };
export type CanvasField<Value = unknown> = CustomField<Value> | ({ label?: string } & (
    | { type: 'text' | 'textarea' | 'richtext'; placeholder?: string }
    | { type: 'number'; min?: number; max?: number; step?: number; placeholder?: string }
    | { type: 'radio' | 'select'; options: readonly { label: string; value: unknown }[] }
    | { type: 'array'; arrayFields: Fields }
    | { type: 'object'; objectFields: Fields }
    | SlotField
));
export type Fields<Props extends object = Record<string, unknown>> = { [K in keyof Props]?: CanvasField<Props[K]> };
type Project<Value, Shallow extends boolean> =
    Value extends readonly { type: string; props: { id: string } }[] ? CanvasSlotComponent :
    Shallow extends true ? Value :
    Value extends object ? { [K in keyof Value]: Project<Value[K], false> } : Value;

type Definition<Props extends object, Extra, Shallow extends boolean> = CanvasResolvers<Props> & {
    label?: string;
    inline?: boolean;
    fields?: Fields<Props>;
    defaultProps?: Partial<Props>;
    render(props: { [K in keyof Props]: Project<Props[K], Shallow> } & Extra & { id: string; puck: CanvasContext }): ReactNode;
};
type Configuration<Components extends object, Root extends object, Shallow extends boolean = false> = {
    components: { [K in keyof Components]: Definition<Components[K] & object, unknown, Shallow> };
    root?: Partial<Definition<Root, { children: ReactNode }, Shallow>>;
};
export type CanvasConfig<C extends object = CanvasComponents, R extends object = Record<string, unknown>> =
    C extends { components: infer Components extends object; root: infer Root extends object }
        ? Configuration<Components, Root, C extends { shallow: true } ? true : false> : Configuration<C, R>;

/** Controls available inside an extension renderer. The enclosing host owns history. */
export type ContentControls<D> = CanvasResolution & {
    data: D;
    selectedId: string | null;
    change(value: D): void;
    select(id: string): void;
    isCurrent(): boolean;
    canMove(id: string, parent: string | null, field: string): boolean;
    move(id: string, name: string, index: number): void;
};
const EditorContext = createContext<ContentControls<CanvasData> | null>(null);
export function useContentEditor<D extends CanvasData = CanvasData>() {
    const controls = useContext(EditorContext);
    if (!controls) throw new Error('A content renderer requires ContentEditor.');
    return controls as ContentControls<D>;
}
/** Stable reader for event handlers and delayed work. */
export function useGetContentEditor<D extends CanvasData = CanvasData>() {
    const store = useContext(CanvasStore);
    const initial = useContext(EditorContext);
    const [read] = useState(() => () => store!.read(initial!));
    if (!store) throw new Error('A content renderer requires ContentEditor.');
    return read as () => ContentControls<D>;
}

/** Select from the same render as the inspector and surface, including controlled updates. */
export function useContentSelector<T, D extends CanvasData = CanvasData>(select: (state: ContentControls<D>) => T) {
    return select(useContentEditor<D>());
}

export type ContentEditorProps<C extends CanvasConfig, D extends CanvasData = CanvasData> = Readonly<{
    config: C;
    data: D;
    selectedId: string | null;
    onSelect: (id: string) => void;
    onChange: (data: D) => void;
    rejectionRevision?: number;
    /** A host with its own semantic movement policy supplies its own controls. */
    moves?: boolean;
    /** Host-validated reorders in the same slot when the built-in movement UI is disabled. */
    onMove?: (next: D) => void;
    controls?: ReactNode;
    renderSurface?: (surface: ReactNode) => ReactNode;
}>;

export function ContentEditor<C extends CanvasConfig, D extends CanvasData>({
    config, data, selectedId, onSelect, onChange, rejectionRevision = 0, moves = true, onMove, controls, renderSurface,
}: ContentEditorProps<C, D>) {
    const [proposal, setProposal] = useState<{ source: D; config: C; host: typeof onChange; value: D; revision: number }>();
    const current = proposal?.source === data && proposal.config === config && proposal.host === onChange
        && proposal.revision === rejectionRevision ? proposal.value : data;
    if (proposal && current === data) setProposal(undefined);
    const [version, setVersion] = useState(0);
    const [selection, setSelection] = useState({ authority: selectedId, value: selectedId });
    if (selection.authority !== selectedId) setSelection({ authority: selectedId, value: selectedId });
    const rawTree = useMemo(() => {
        assertContentEditorInput(current, config);
        return canvasTree(current, config);
    }, [current, config]);
    const requested = selection.authority === selectedId ? selection.value : selectedId;
    const projected = requested && !rawTree.nodes.has(requested) ? null : requested;
    const submit = useCallback((next: CanvasData) => {
        assertContentEditorInput(next, config);
        const value = structuredClone(next) as D;
        setProposal({ source: data, config, host: onChange, value, revision: rejectionRevision });
        onChange(structuredClone(value));
    }, [data, config, rejectionRevision, onChange]);
    const resolution = useCanvasResolvers({data: current, config, tree: rawTree, selectedId: projected, rejectionRevision, inspectFields: Boolean(controls), onResolve: submit});
    const tree = useMemo(() => protectTree(rawTree, resolution.getPermissions), [rawTree, resolution]);
    const [store] = useState(createCanvasStore);
    const snapshot: ContentControls<D> = useMemo((): ContentControls<D> => {
        const isCurrent = (): boolean => store.isCurrent(controlsForRevision) && resolution.isActive();
        const controlsForRevision: ContentControls<D> = {
            ...resolution,
            async resolveDataById(id, trigger) {
                if (store.isCurrent(controlsForRevision)) await resolution.resolveDataById(id, trigger);
            },
            async refreshPermissions(id) {
                if (store.isCurrent(controlsForRevision)) await resolution.refreshPermissions(id);
            },
            data: structuredClone(current),
            selectedId: projected,
            isCurrent,
            canMove(id, parent, field) {
                const slot = tree.slots.get(JSON.stringify([parent,field]));
                return Boolean(slot && allowsMove(tree, id, slot));
            },
            move(id, name, index) {
                if (!isCurrent()) return;
                if (!moves && (!onMove || !tree.slots.get(name)?.items.some(item => item.props.id === id))) return;
                const next = moveItem(current, config, tree, id, name, index);
                if (next && !moves) {
                    store.invalidate();
                    setVersion(version + 1);
                    onMove!(structuredClone(next) as D);
                } else if (next) {
                    controlsForRevision.select(id);
                    store.invalidate();
                    submit(next);
                }
            },
            change(value) {
                if (!isCurrent()) return;
                const next = structuredClone(value);
                assertContentEditorInput(next, config);
                validateValue(next);
                if (!canEdit(current, next, config, tree, resolution.getPermissions('root').edit)) return;
                store.invalidate();
                submit(next);
            },
            select(id) {
                if (!store.isCurrent(controlsForRevision) || id === (projected ?? '') || (id && !tree.nodes.has(id))) return;
                if (projected && document.activeElement?.closest('.content-inline-editor, .mdxeditor-popup-container')) return;
                store.invalidate();
                setSelection({ authority: selectedId, value: id || (selectedId === null ? null : '') });
                if (id || selectedId !== null) onSelect(id);
            },
        };
        return controlsForRevision;
    }, [config, current, moves, onMove, onSelect, projected, resolution, selectedId, store, submit, tree, version]);
    const surface = <CanvasSurface config={config} moves={moves} tree={tree} />;
    return <CanvasStore.Provider value={store}>
        <EditorContext.Provider value={snapshot}>
            <CanvasCommit store={store} value={snapshot} />
            {resolution.resolutionError && <div role="alert">{resolution.resolutionError}</div>}
            {controls}
            {renderSurface ? renderSurface(surface) : surface}
        </EditorContext.Provider>
    </CanvasStore.Provider>;
}
