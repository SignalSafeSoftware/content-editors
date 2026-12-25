import { createContext, createElement, Fragment, useContext, useMemo, useState, type ReactNode } from 'react';
import { useContentEditor, type CanvasBlock, type CanvasConfig, type CanvasContext, type CanvasSlot, type CanvasSlotComponent, type Fields } from './ContentEditor';
import { CanvasMovement } from './CanvasMovement';
import { projectFields, type CanvasTree } from './canvasTree';

type Draw = (name: string, options: Parameters<CanvasSlotComponent>[0]) => ReactNode;
const SlotRenderer = createContext<Draw | null>(null);

function ProjectedSlot({ name, options }: Readonly<{name: string; options: Parameters<CanvasSlotComponent>[0]}>) {
    return useContext(SlotRenderer)!(name, options);
}

// A host may mount a slot as a component. Keep its React identity through edits and selection.
function useSlotComponents(tree: CanvasTree) {
    const [previous, setPrevious] = useState(() => new Map<string, CanvasSlotComponent>());
    const slots = new Map<string, CanvasSlotComponent>();
    for (const name of tree.slots.keys()) {
        slots.set(name, previous.get(name) ?? (options => <ProjectedSlot name={name} options={options} />));
    }
    if (previous.size !== slots.size || [...slots.keys()].some(name => !previous.has(name))) {
        setPrevious(slots);
        return slots;
    }
    return previous;
}

export function CanvasSurface({ config, moves, tree }: Readonly<{ config: CanvasConfig; moves: boolean; tree: CanvasTree }>) {
    const editor = useContentEditor();
    const slots = useSlotComponents(tree);
    const { content, draw } = useMemo(() => renderCanvas(config, moves, tree, editor, slots),
        [config, moves, tree, editor, slots]);
    return <SlotRenderer.Provider value={draw}>
        {moves ? <CanvasMovement tree={tree}>{content}</CanvasMovement> : content}
    </SlotRenderer.Provider>;
}

function renderCanvas(config: CanvasConfig, moves: boolean, tree: CanvasTree,
    {data, selectedId}: ReturnType<typeof useContentEditor>, slots: Map<string, CanvasSlotComponent>) {
    function renderSlot(name: string, items: CanvasSlot, { as: Surface = 'div', ...props }: Parameters<CanvasSlotComponent>[0] = {}) {
        return createElement(Surface, { ...props, 'data-canvas-slot': name }, items.map(renderItem));
    }
    function context(id: string, metadata: Record<string, unknown> = {}): CanvasContext {
        return {
            metadata: { ...metadata },
            isEditing: true,
            dragRef(node) {
                if (node) {
                    node.dataset.canvasComponent = id;
                    node.draggable = moves && !tree.locked.has(id);
                }
            },
            renderDropZone({ zone }) {
                const name = id + ':' + zone;
                const key = 'zone:' + name;
                if (!tree.unique || tree.slots.get(key)?.unresolved) return null;
                return renderSlot(key, data.zones?.[name] ?? []);
            },
        };
    }
    function project(id: string | null, props: Record<string, unknown>, fields: Fields = {}) {
        return projectFields(props, fields, path => slots.get(JSON.stringify([id, ...path])));
    }
    function renderItem({ type, props }: CanvasBlock) {
        const definition = config.components[type];
        if (!Object.hasOwn(config.components, type) || !definition) throw new TypeError('Missing content renderer for ' + type);
        const { id } = props;
        const content = createElement(definition.render, {
            ...project(id, { ...definition.defaultProps, ...props }, definition.fields),
            id, puck: context(id, definition.metadata),
        });
        return definition.inline ? <Fragment key={id}>{content}</Fragment> :
            <div key={id} data-canvas-component={id} data-selected={(moves && id === selectedId) || undefined} draggable={moves && !tree.locked.has(id)}>{content}</div>;
    }
    const children = renderSlot('content', data.content);
    const root = config.root;
    const Root = root?.render;
    const content = Root ? <Root
        {...project(null, { ...root.defaultProps, ...(data.root.props ?? data.root) }, root.fields)}
        id="root" puck={context('root', root.metadata)}
    >{children}</Root> : children;
    const draw: Draw = (name, options) => renderSlot(name, structuredClone(tree.slots.get(name)!.items), options);
    return { content, draw };
}
