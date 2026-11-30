import type { RefObject } from 'react';
import { useContentOverflow } from '@signalsafe/content-editor-react/useContentOverflow';

/** Slide consumers use the content owner's leaf-overflow measurement. */
export function useCanvasOverflow(canvas: RefObject<HTMLElement | null>, blocks: readonly { type: string; props: { id: string } }[], enabled: boolean, width: string, onChange?: (ids: string[]) => void) {
    useContentOverflow(canvas, blocks, enabled, width, onChange);
}
