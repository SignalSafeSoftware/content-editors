import { useLayoutEffect, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { useContentEditor } from './ContentEditor';
import { destinations, type CanvasTree } from './canvasTree';

function owner(target: EventTarget) {
    return (target as Element).closest<HTMLElement>('[data-canvas-component]');
}

/** Drag payloads never supply document data. Only a drag from this mounted revision may move an item. */
export function CanvasMovement({ tree, children }: Readonly<{ tree: CanvasTree; children: ReactNode }>) {
    const { selectedId, move, select, isCurrent } = useContentEditor();
    const drag = useRef<{ source: string; valid: () => boolean } | null>(null);
    const pressed = useRef<string | null>(null);
    function clearPress() { pressed.current = null; }
    const surface = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState<string[]>([]);
    useLayoutEffect(() => {
        const names = Array.from(surface.current!.querySelectorAll<HTMLElement>('[data-canvas-slot]'), slot => slot.dataset.canvasSlot!);
        if (JSON.stringify(names) !== JSON.stringify(visible)) setVisible(names);
    }, [children, visible]);
    const options = selectedId ? destinations(tree, selectedId).filter(({name}) => visible.includes(name)) : [];
    function drop(event: DragEvent) {
        const active = drag.current;
        drag.current = null;
        if (!active?.valid() || !(event.target instanceof Element)) return;
        event.preventDefault();
        const name = event.target.closest<HTMLElement>('[data-canvas-slot]')?.dataset.canvasSlot;
        const slot = name && tree.slots.get(name);
        if (!slot) return;
        const item = owner(event.target);
        const before = slot.items.findIndex(child => child.props.id === item?.dataset.canvasComponent);
        if (before < 0 || !item) return move(active.source, slot.name, slot.items.length);
        const bounds = item.getBoundingClientRect();
        move(active.source, slot.name, before + Number(event.clientY >= bounds.top + bounds.height / 2));
    }
    return <fieldset aria-label="Content canvas">
        <label><span>Canvas selection</span>
            <select value={selectedId ?? ''} onChange={event => select(event.target.value)}>
                <option value="">Root</option>
                {[...tree.nodes.keys()].map(id => <option key={id}>{id}</option>)}
            </select>
        </label>
        {selectedId && <label><span>Move selected component</span>
            <select value="" disabled={!options.length} onChange={event => {
                const target = options[Number.parseInt(event.target.value, 10)];
                if (target) move(selectedId, target.name, target.index);
            }}>
                <option value="" disabled>Choose destination</option>
                {options.map(({ label }, index) => <option key={label} value={index}>{label}</option>)}
            </select>
        </label>}
        <div ref={surface}
            onPointerDownCapture={event => {
                drag.current = null;
                pressed.current = owner(event.target)?.dataset.canvasComponent ?? '';
                select(pressed.current);
            }}
            onPointerUpCapture={clearPress}
            onPointerCancelCapture={clearPress}
            onDragStart={event => {
                const source = owner(event.target)?.dataset.canvasComponent;
                // Browsers may start a parent drag when the pressed child is locked.
                const retargeted = pressed.current !== null && pressed.current !== source;
                clearPress();
                if (retargeted) event.preventDefault();
                drag.current = source && !retargeted ? { source, valid: isCurrent } : null;
            }}
            onDragEnd={() => { drag.current = null; }}
            onDragOver={event => { if (drag.current?.valid()) event.preventDefault(); }}
            onDrop={drop}>{children}</div>
    </fieldset>;
}
