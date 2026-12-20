import type { NarrationSegment } from './narration';

/** Read only the selected presentation’s rendered content, never device UI or hidden slides. */
export function renderedNarrationText(segment: NarrationSegment, selector = '[data-slide-deck-current]'): string | undefined {
    const roots = document.querySelectorAll<HTMLElement>(
        selector
    );
    const text = Array.from(roots).flatMap((root) =>
        Array.from(root.querySelectorAll<HTMLElement>('[data-narration-segment]'))
            .filter(
                (node) =>
                    !node.closest('[hidden], [data-slide-thumbnail]') &&
                    node.getClientRects().length > 0 &&
                    (segment.id === 'intro'
                        ? node.dataset.narrationSegment === 'intro'
                        : node.dataset.narrationSegment === 'timed' &&
                          (!node.dataset.narrationId || node.dataset.narrationId === segment.id))
            )
            .map((node) => (node.textContent || '').trim())
            .filter(Boolean)
    );
    return text.length ? text.join('\n\n') : undefined;
}
