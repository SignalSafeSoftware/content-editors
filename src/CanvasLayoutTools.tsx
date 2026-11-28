import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react';
import type { SlideImageProps } from './contracts/types.gen';
import type { PuckSlideData } from './slideCanvasTypes';
import { ImageAssetPicker } from './ImageAssetPicker';
import { LessonImage } from './LessonImage';

const GRID_UNITS = 12;
export const CanvasToolsContext = createContext<{
    data: PuckSlideData;
    selectedId: string;
    change: (data: PuckSlideData, label: string) => void;
    inspectImage: () => void;
    addContent?: (id: string) => void;
} | null>(null);

export function resizeColumns(
    data: PuckSlideData,
    leftId: string,
    rightId: string,
    width: number
): PuckSlideData {
    const left = data.content.find((block) => block.props.id === leftId);
    const right = data.content.find((block) => block.props.id === rightId);
    if (
        left?.type !== 'Column' ||
        right?.type !== 'Column' ||
        left.props.parentId !== right.props.parentId
    )
        return data;
    const total = left.props.width + right.props.width;
    if (total > GRID_UNITS) return data;
    const next = Math.max(1, Math.min(total - 1, Math.round(width)));
    return {
        ...data,
        content: data.content.map((block) => {
            if (block === left) return { ...left, props: { ...left.props, width: next } };
            if (block === right)
                return { ...right, props: { ...right.props, width: total - next } };
            return block;
        }),
    };
}

function resizeKeyWidth(key: string, width: number, max: number): number | undefined {
    if (key === 'ArrowLeft') return width - 1;
    if (key === 'ArrowRight') return width + 1;
    if (key === 'Home') return 1;
    if (key === 'End') return max;
    return undefined;
}

/** Resizes one boundary in grid units; the neighboring column absorbs the difference. */
export function ColumnResizeHandle({ id }: Readonly<{ id: string }>) {
    const tools = useContext(CanvasToolsContext);
    const drag = useRef<{ x: number; width: number; rowWidth: number; total: number } | null>(null);
    const handle = useRef<HTMLDivElement>(null);
    const [bounds, setBounds] = useState<{ top: number; height: number } | null>(null);
    useLayoutEffect(() => {
        const element = handle.current;
        const owner = element?.closest<HTMLElement>('[data-block-id]');
        const row = owner?.parentElement;
        if (!element || !owner || !row) return;
        const columns = Array.from(row.children).filter(
            (child): child is HTMLElement =>
                child instanceof HTMLElement && Object.hasOwn(child.dataset, 'blockId')
        );
        const measure = () => {
            const rowBounds = (row.closest('[data-block-id]') ?? row).getBoundingClientRect();
            const next = {
                top: rowBounds.top - owner.getBoundingClientRect().top,
                height: rowBounds.height,
            };
            setBounds((previous) =>
                previous?.top === next.top && previous.height === next.height ? previous : next
            );
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(row);
        columns.forEach((child) => observer.observe(child));
        return () => observer.disconnect();
    }, [tools?.data, id]);
    if (!tools) return null;
    const column = tools.data.content.find((block) => block.props.id === id);
    if (column?.type !== 'Column') return null;
    const columns = tools.data.content.filter(
        (block): block is Extract<PuckSlideData['content'][number], { type: 'Column' }> =>
            block.type === 'Column' && block.props.parentId === column.props.parentId
    );
    const index = columns.indexOf(column);
    const next = columns[index + 1];
    const totalWidth = columns.reduce(
        (sum, block) => sum + block.props.width,
        0
    );
    if (!next || totalWidth > GRID_UNITS) return null;
    const max = column.props.width + next.props.width - 1;
    const change = (width: number) =>
        tools.change(resizeColumns(tools.data, id, next.props.id, width), 'Columns resized');
    return (
        <div
            ref={handle}
            style={bounds ? { top: bounds.top, height: bounds.height, bottom: 'auto' } : undefined}
            role="slider"
            aria-orientation="horizontal"
            tabIndex={0}
            aria-label={`Resize columns ${index + 1} and ${index + 2}`}
            aria-valuemin={1}
            aria-valuemax={max}
            aria-valuenow={column.props.width}
            aria-valuetext={`${column.props.width} and ${next.props.width} of 12 desktop units`}
            title="Drag to resize columns. Arrow keys resize; Home and End use the minimum and maximum."
            className="lesson-column-resizer"
            data-puck-overlay-portal="true"
            onClickCapture={(event) => event.stopPropagation()}
            onPointerDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
                const row = event.currentTarget.closest('[data-block-id]')?.parentElement;
                if (!row) return;
                drag.current = {
                    x: event.clientX,
                    width: column.props.width,
                    rowWidth: row.getBoundingClientRect().width,
                    total: max + 1,
                };
                event.currentTarget.setPointerCapture(event.pointerId);
                event.currentTarget.focus();
            }}
            onPointerMove={(event) => {
                const initial = drag.current;
                if (!initial?.rowWidth) return;
                event.stopPropagation();
                change(
                    Math.max(
                        1,
                        Math.min(
                            initial.total - 1,
                            initial.width +
                                Math.round(
                                    ((event.clientX - initial.x) / initial.rowWidth) * GRID_UNITS
                                )
                        )
                    )
                );
            }}
            onPointerUp={(event) => {
                if (!drag.current) return;
                drag.current = null;
                event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={() => {
                drag.current = null;
            }}
            onKeyDown={(event) => {
                const width = resizeKeyWidth(event.key, column.props.width, max);
                if (width === undefined) return;
                event.preventDefault();
                event.stopPropagation();
                change(width);
            }}
        >
            <span aria-hidden="true">
                <i className="bi bi-grip-vertical" />
            </span>
        </div>
    );
}

export function CanvasImage({ id, ...props }: Readonly<SlideImageProps>) {
    const tools = useContext(CanvasToolsContext);
    const active = tools?.selectedId === id;
    return (
        <>
            <LessonImage key={props.src} {...props} />
            {active && (
                <div
                    className="lesson-canvas-tools d-flex flex-wrap gap-2 p-2 border rounded bg-body"
                    data-puck-overlay-portal="true"
                    onPointerDown={(event) => event.stopPropagation()}
                >
                    <ImageAssetPicker
                        hasImage={Boolean(props.src)}
                        onSelect={(src) =>
                            tools.change(
                                {
                                    ...tools.data,
                                    content: tools.data.content.map((block) =>
                                        block.props.id === id && block.type === 'Image'
                                            ? { ...block, props: { ...block.props, src } }
                                            : block
                                    ),
                                },
                                'Image replaced'
                            )
                        }
                    />
                    <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClickCapture={(event) => {
                            event.stopPropagation();
                            tools.inspectImage();
                        }}
                    >
                        Image properties
                    </button>
                </div>
            )}
        </>
    );
}
