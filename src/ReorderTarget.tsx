import { useEffect, useState, type ReactNode } from 'react';
import { acceptsReorder, dropAfter, reorderScope } from './ReorderHandle';

/** A visible insertion edge follows the same before/after rule used on drop. */
export function ReorderTarget({
    type,
    scope = 'root',
    label,
    className,
    onMove,
    children,
}: Readonly<{
    type: string;
    scope?: string;
    label: string;
    className: string;
    onMove: (source: string, after: boolean) => void;
    children: ReactNode;
}>) {
    const [edge, setEdge] = useState<'before' | 'after'>();
    useEffect(() => {
        if (!edge) return;
        const clear = () => setEdge(undefined);
        document.addEventListener('dragend', clear);
        return () => document.removeEventListener('dragend', clear);
    }, [edge]);
    return (
        <div
            className={`lesson-reorder-target ${className}`}
            data-drop-position={edge}
            data-drop-label={edge ? `Move ${edge} ${label}` : undefined}
            onDragOver={(event) => {
                if (!acceptsReorder(event, type)) return;
                const scopes = Array.from(event.dataTransfer.types).filter((value) =>
                    value.startsWith(`${type}-scope-`)
                );
                if (scopes.length && !scopes.includes(reorderScope(type, scope))) {
                    event.dataTransfer.dropEffect = 'none';
                    setEdge(undefined);
                    return;
                }
                event.preventDefault();
                event.stopPropagation();
                event.dataTransfer.dropEffect = 'move';
                setEdge(dropAfter(event) ? 'after' : 'before');
            }}
            onDragLeave={(event) => {
                if (
                    !(event.relatedTarget instanceof Node) ||
                    !event.currentTarget.contains(event.relatedTarget)
                )
                    setEdge(undefined);
            }}
            onDrop={(event) => {
                if (!acceptsReorder(event, type)) return;
                event.preventDefault();
                event.stopPropagation();
                const scopes = Array.from(event.dataTransfer.types).filter((value) =>
                    value.startsWith(`${type}-scope-`)
                );
                if (!scopes.length || scopes.includes(reorderScope(type, scope)))
                    onMove(event.dataTransfer.getData(type), dropAfter(event));
                setEdge(undefined);
            }}
        >
            {children}
        </div>
    );
}
