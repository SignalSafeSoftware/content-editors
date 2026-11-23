import type { NarrationSegment } from './narration';

/** Read only the selected lesson's rendered content, never device UI or hidden slides. */
export function renderedNarrationText(segment: NarrationSegment): string | undefined {
    const roots = document.querySelectorAll<HTMLElement>(
        '.lesson-slide .slide-text-column, .reveal .present .slide-text-column'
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
