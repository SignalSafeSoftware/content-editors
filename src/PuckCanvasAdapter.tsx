import { Puck, createUsePuck, type Config } from '@puckeditor/core';
import { useEffect, useMemo, useRef, useState } from 'react';
import { bootstrapBlockDefinition, isBootstrapBlock } from './bootstrapRegistry';
import { layoutParent } from './layout';
import { canContainSlideBlock, validateSlideContent } from './slideDocument';
import { zPuckSlideContentInput } from './contracts/zod.gen';
import type {
    PuckSlideData,
    SlideCanvasComponents,
    SlideCanvasRootProps,
} from './slideCanvasTypes';

function structural(block: PuckSlideData['content'][number]): boolean {
    return (
        block.type === 'Row' ||
        block.type === 'Column' ||
        (isBootstrapBlock(block) && bootstrapBlockDefinition(block.type).allowedChildren.length > 0)
    );
}

function persistedRoot(data: PuckSlideData) {
    const container = data.root.props?.container;
    return {
        props: {
            title: data.root.props?.title,
            simulator: data.root.props?.simulator,
            ...(container !== undefined ? { container } : {}),
        },
    };
}

/** Puck zones are an editing projection; persisted documents retain flat identities. */
export function toCanvasData(data: PuckSlideData): PuckSlideData {
    if (!validateSlideContent({ root: persistedRoot(data), content: data.content }).success)
        throw new Error('Cannot project an invalid slide tree.');
    const zones: NonNullable<PuckSlideData['zones']> = {};
    for (const block of data.content) {
        if (structural(block)) zones[`${block.props.id}:children`] ??= [];
        const parent = layoutParent(block);
        if (parent) {
            const children = zones[`${parent}:children`] ??= [];
            children.push(block);
        }
    }
    return { ...data, content: data.content.filter((block) => !layoutParent(block)), zones };
}

export function fromCanvasData(data: PuckSlideData): PuckSlideData | null {
    const content: unknown[] = [];
    const seen = new Set<string>();
    const knownZones = new Set<string>();
    function visit(
        blocks: PuckSlideData['content'],
        parent?: PuckSlideData['content'][number],
        depth = 1
    ): boolean {
        if (blocks.length === 0) return true;
        if (depth > 12 || content.length + blocks.length > 100) return false;
        for (const block of blocks) {
            if (
                content.length >= 100 ||
                seen.has(block.props.id) ||
                !canContainSlideBlock(parent?.type, block.type)
            )
                return false;
            seen.add(block.props.id);
            const props = { ...block.props };
            if ('parentId' in props) delete props.parentId;
            content.push({
                type: block.type,
                props: { ...props, ...(parent ? { parentId: parent.props.id } : {}) },
            });
            const zone = `${block.props.id}:children`;
            if (structural(block)) knownZones.add(zone);
            if (!visit(data.zones?.[zone] ?? [], block, depth + 1)) return false;
        }
        return true;
    }
    if (!visit(data.content) || Object.keys(data.zones ?? {}).some((zone) => !knownZones.has(zone)))
        return null;
    const parsed = zPuckSlideContentInput.safeParse({
        root: persistedRoot(data),
        content,
    });
    if (!parsed.success || !validateSlideContent(parsed.data).success) return null;
    return {
        ...parsed.data,
        root: { ...data.root, props: { ...data.root.props, ...parsed.data.root.props } },
    };
}

const useSlidePuck = createUsePuck<Config<SlideCanvasComponents, SlideCanvasRootProps>>();
function CanvasStateBridge({
    data,
    selectedId,
    onSelect,
    rejectionRevision,
}: Readonly<{
    data: PuckSlideData;
    selectedId: string;
    onSelect: (id: string) => void;
    rejectionRevision: number;
}>) {
    const api = useSlidePuck((state) => state);
    const { dispatch, selectedItem } = api;
    const latest = useRef({ api, onSelect, selectedId });
    latest.current = { api, onSelect, selectedId };
    const engineId = selectedItem?.props.id ?? '';
    const previousSelection = useRef(engineId);
    const pendingSelection = useRef<string | undefined>(undefined);
    const serialized = JSON.stringify(data);
    const previous = useRef(serialized);
    const previousRejection = useRef(rejectionRevision);
    useEffect(() => {
        if (previous.current === serialized && previousRejection.current === rejectionRevision)
            return;
        previousRejection.current = rejectionRevision;
        previous.current = serialized;
        pendingSelection.current = selectedId === '__simulator__' ? '' : selectedId;
        dispatch({ type: 'setData', data, recordHistory: false });
    }, [serialized, data, dispatch, selectedId, rejectionRevision]);
    useEffect(() => {
        const current = latest.current.api;
        const selector = selectedId ? current.getSelectorForId(selectedId) : null;
        // A newly inserted/duplicated item may not be in Puck's projection yet.
        if (selectedId && selectedId !== '__simulator__' && !selector) return;
        if (JSON.stringify(current.appState.ui.itemSelector) !== JSON.stringify(selector ?? null)) {
            pendingSelection.current = selectedId === '__simulator__' ? '' : selectedId;
            current.dispatch({
                type: 'setUi',
                ui: { itemSelector: selector ?? null },
                recordHistory: false,
            });
        }
    }, [selectedId, api.appState.data]);
    useEffect(() => {
        if (pendingSelection.current !== undefined) {
            if (engineId !== pendingSelection.current) return;
            pendingSelection.current = undefined;
            previousSelection.current = engineId;
            return;
        }
        if (previousSelection.current === engineId) return;
        previousSelection.current = engineId;
        if (!engineId && latest.current.selectedId === '__simulator__') return;
        latest.current.onSelect(engineId);
    }, [engineId]);
    return null;
}
export function InteractiveSlideCanvas({
    data,
    selectedId,
    onSelect,
    onChange,
    config,
}: Readonly<{
    config: Config<SlideCanvasComponents, SlideCanvasRootProps>;
    data: PuckSlideData;
    selectedId: string;
    onSelect: (id: string) => void;
    onChange: (data: PuckSlideData, label?: string) => void;
}>) {
    const [rejectionRevision, setRejectionRevision] = useState(0);
    const projected = useMemo(() => toCanvasData(data), [data]);
    return (
        <Puck
            config={config}
            data={projected}
            iframe={{ enabled: false }}
            permissions={{ delete: false, duplicate: false, insert: false }}
            overrides={{ actionBar: EmptyActionBar }}
            onChange={(next) => {
                const restored = fromCanvasData(next);
                // Puck owns movement only; insertion/deletion belong to the authoring document.
                // Ignore stale callbacks that would resurrect externally deleted blocks.
                const identities = new Set(data.content.map((block) => block.props.id));
                if (
                    restored &&
                    restored.content.length === data.content.length &&
                    restored.content.every((block) => identities.has(block.props.id)) &&
                    JSON.stringify(restored) !== JSON.stringify(data)
                )
                    onChange(restored, 'Component moved');
                else if (
                    !restored ||
                    restored.content.length !== data.content.length ||
                    restored.content.some((block) => !identities.has(block.props.id))
                )
                    setRejectionRevision((revision) => revision + 1);
            }}
        >
            <CanvasStateBridge
                data={projected}
                selectedId={selectedId}
                onSelect={onSelect}
                rejectionRevision={rejectionRevision}
            />
            <Puck.Preview />
        </Puck>
    );
}

function EmptyActionBar() {
    return <></>;
}
