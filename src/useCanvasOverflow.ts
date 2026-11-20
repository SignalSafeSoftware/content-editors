import { useEffect, useRef, type RefObject } from 'react';

/** Measure authored leaf content, not the intentionally scrollable viewport or device shell. */
export function useCanvasOverflow(
    canvas: RefObject<HTMLDivElement | null>,
    blocks: readonly { type: string; props: { id: string } }[],
    enabled: boolean,
    width: string,
    onChange?: (ids: string[]) => void
) {
    const callback = useRef(onChange);
    callback.current = onChange;
    useEffect(() => {
        const element = canvas.current;
        if (!enabled || !element) {
            callback.current?.([]);
            return;
        }
        let frame = 0;
        const measure = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const ids = blocks
                    .filter((block) => !['Row', 'Column'].includes(block.type))
                    .flatMap((block) => {
                        const node = Array.from(
                            element.querySelectorAll<HTMLElement>('[data-block-id]')
                        ).find((item) => item.dataset.blockId === block.props.id);
                        if (!node || node.querySelector('.lesson-inline-editor')) return [];
                        const children = Array.from(node.children).filter(
                            (item) => !item.classList.contains('lesson-canvas-tools')
                        );
                        return children.some(
                            (item) =>
                                item.clientWidth > 0 &&
                                item.scrollWidth > Math.min(item.clientWidth, node.clientWidth) + 2
                        )
                            ? [block.props.id]
                            : [];
                    });
                callback.current?.(ids);
            });
        };
        const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
        resize?.observe(element);
        const observer = new MutationObserver(measure);
        observer.observe(element, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['style', 'class', 'hidden'],
        });
        element.addEventListener('load', measure, true);
        measure();
        return () => {
            cancelAnimationFrame(frame);
            resize?.disconnect();
            observer.disconnect();
            element.removeEventListener('load', measure, true);
        };
    }, [canvas, blocks, enabled, width]);
}
