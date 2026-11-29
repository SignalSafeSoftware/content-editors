import { afterEach, expect, it, vi } from 'vitest';
import { renderedNarrationText } from '../src/narrationDom';
function geometry(element: HTMLElement, width = 20, height = 10): void {
    const rect = new DOMRect(0, 0, width, height);
    vi.spyOn(element, 'getBoundingClientRect').mockReturnValue(rect);
    vi.spyOn(element, 'getClientRects').mockReturnValue({
        0: rect,
        length: 1,
        item: (index) => (index === 0 ? rect : null),
        [Symbol.iterator]: () => [rect][Symbol.iterator](),
    });
}
afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
});
it('narrates only visible selected text, resolves exact timed identities and omits empty fragments', () => {
    document.body.innerHTML =
        '<main><div data-slide-deck-current><p data-narration-segment="intro"> Intro </p><p data-narration-segment="timed" data-narration-id="chosen"> Chosen text </p><p data-narration-segment="timed">Legacy timed text</p><p data-narration-segment="timed" data-narration-id="other">Other text</p><p data-narration-segment="timed"></p><div hidden><p data-narration-segment="timed">Hidden text</p></div><p data-narration-segment="timed" id="unlaid">Not laid out</p><p data-narration-segment="unknown">Unknown segment</p></div></main>';
    for (const node of document.querySelectorAll<HTMLElement>('[data-narration-segment]'))
        if (node.id !== 'unlaid') geometry(node);
    expect(renderedNarrationText({ id: 'intro', atMs: 0, text: 'fallback' }, '[data-slide-deck-current]')).toBe('Intro');
    expect(renderedNarrationText({ id: 'chosen', atMs: 0, text: 'fallback' }, '[data-slide-deck-current]')).toBe(
        'Chosen text\n\nLegacy timed text',
    );
    document.body.replaceChildren();
    expect(renderedNarrationText({ id: 'intro', atMs: 0, text: 'fallback' }, '[data-slide-deck-current]')).toBeUndefined();
});
