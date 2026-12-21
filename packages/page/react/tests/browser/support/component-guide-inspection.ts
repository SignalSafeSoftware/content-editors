import type { BootstrapBlock } from "../../../src/blocks/bootstrap/bootstrapRegistry";

export type GuideBlockTypes = Readonly<Record<string, BootstrapBlock['type']>>;

/** Inspect painted surfaces without changing selection, styles, or the component model. */
export function inspectComponentGuides(root: Element, { types, includeSnapshot }: {
    types: GuideBlockTypes;
    includeSnapshot: boolean;
}) {
    // Only reuse measurements within this synchronous scan. Each interaction
    // or viewport change gets a fresh inspection of the entire canvas.
    const visibility = new Map<Element, boolean>();
    const visible = (node: Element) => {
        const measured = visibility.get(node);
        if (measured !== undefined) return measured;
        const box = node.getBoundingClientRect(), css = getComputedStyle(node);
        const result = box.width > 0 && box.height > 0 && css.visibility !== 'hidden' && css.display !== 'none' && !node.closest('[hidden],.visually-hidden');
        visibility.set(node, result);
        return result;
    };
    const guide = (node: Element) => {
        const css = getComputedStyle(node);
        if (['dashed','dotted','solid'].includes(css.outlineStyle) && Number.parseFloat(css.outlineWidth) > 0) return true;
        if (['dashed','dotted'].includes(css.borderTopStyle)) return true;
        const after = getComputedStyle(node,'::after');
        return after.content !== 'none' && after.content !== 'normal' && ['dashed','dotted'].includes(after.borderTopStyle);
    };
    const coverage = new Map<Element, boolean>();
    const covered = (node: Element | null): boolean => {
        if (!node || node === root) return false;
        const measured = coverage.get(node);
        if (measured !== undefined) return measured;
        const result = guide(node) || covered(node.parentElement);
        coverage.set(node, result);
        return result;
    };
    const owner = (node: Element) => node.closest<HTMLElement>('[data-block-id]')?.dataset.blockId ?? '';
    const describe = (node: Element) => {
        const id = owner(node);
        return {id, type: types[id], tag: node.tagName, text: (node.getAttribute('aria-label') ?? node.textContent ?? '').trim().slice(0,80)};
    };
    const missingControls = Array.from(root.querySelectorAll('button,a,input,select,textarea,[role=tab]'))
        .filter(node => visible(node) && !node.closest('.btn-check,[aria-hidden=true],.lesson-column-resizer') && !covered(node)).map(describe);
    const missingTexts: ReturnType<typeof describe>[] = [];
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    for (let text = walker.nextNode(); text; text = walker.nextNode()) {
        const parent = text.parentElement;
        if (!parent || !text.textContent?.trim() || parent.closest('.visually-hidden,option,script,style,[aria-hidden=true],.lesson-column-resizer') || !visible(parent) || covered(parent)) continue;
        missingTexts.push({...describe(parent),text:text.textContent.trim().slice(0,80)});
    }
    // Open controls can change guide coverage anywhere, but only the initial state is compared across pages.
    if (!includeSnapshot) return {missingControls, missingTexts, snapshot: null};

    const style = (node: Element) => {
        const css = getComputedStyle(node);
        return {outline:css.outlineStyle,width:css.outlineWidth,color:css.outlineColor,offset:css.outlineOffset};
    };
    const roots = Array.from(root.querySelectorAll<HTMLElement>('[data-block-id]'));
    const signatures = roots.map(node => ({id:node.dataset.blockId,type:types[node.dataset.blockId ?? ''],visible:visible(node),...style(node)}));
    const markers = Array.from(root.querySelectorAll('[data-content-edit-guide]')).filter(visible)
        .map(node => ({...describe(node),...style(node)}));
    const overlaps: string[] = [];
    for (const carousel of Array.from(root.querySelectorAll('.carousel'))) {
        const items = Array.from(carousel.querySelectorAll<HTMLElement>('.carousel-item[data-block-id]')).filter(visible);
        for (let index=1;index<items.length;index++) if (items[index].getBoundingClientRect().top < items[index-1].getBoundingClientRect().bottom - 1) overlaps.push(owner(items[index]));
    }
    const movingGuides = roots.filter(node => node.matches('.spinner-border,.spinner-grow') && visible(node) && getComputedStyle(node).animationName !== 'none').map(describe);
    const emptySurfaces = Array.from(root.querySelectorAll('.content-empty-component')).map(node => {
        const box = node.getBoundingClientRect();
        const ownerBox = node.closest('[data-block-id]')?.getBoundingClientRect();
        return {id: owner(node),width:box.width,height:box.height,ownerWidth:ownerBox?.width,ownerHeight:ownerBox?.height};
    });
    return {missingControls, missingTexts, snapshot: {signatures, markers, overlaps, movingGuides, emptySurfaces}};
}
