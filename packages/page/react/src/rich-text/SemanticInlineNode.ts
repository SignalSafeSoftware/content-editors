import { LinkNode } from '@lexical/link';
import { $getState, $getStateChange, $setState, createState, ElementNode, type DOMConversionMap, type EditorConfig } from 'lexical';
import { sanitizeBootstrapHtml } from './BootstrapInlineText';
import { INLINE_ELEMENTS, validContentUrl } from './inlineMarkup';

// Lexical owns the editable formats. Preserve the remaining inline semantics
// (e.g. abbr titles and small print) through the same allowlist as display.
const formats = new Set(['a', 'b', 'code', 'em', 'i', 's', 'span', 'strong', 'sub', 'sup', 'u']);
const tags = Array.from(INLINE_ELEMENTS).filter(name => name !== 'br');
const markup = createState('inline', {
    parse: value => typeof value === 'string' ? sanitizeBootstrapHtml(value) : '',
});

const sharedAttributes = ['class', 'dir', 'lang'];
function $inlineElement(node: ElementNode) {
    return new DOMParser().parseFromString($getState(node, markup), 'text/html').body.firstElementChild;
}

// Keep Lexical's editable URL, target and title separate from display attributes.
export class InlineLinkNode extends LinkNode {
    override $config() {
        return this.config('inline-link', { extends: LinkNode });
    }
    override createDOM(config: EditorConfig) {
        const link = super.createDOM(config);
        const original = $inlineElement(this);
        for (const name of sharedAttributes) {
            const value = original?.getAttribute(name);
            if (value) link.setAttribute(name, value);
        }
        return link;
    }
}

export class SemanticInlineNode extends ElementNode {
    override $config() {
        return this.config('semantic-inline', { extends: ElementNode });
    }

    static override importDOM(): DOMConversionMap {
        return Object.fromEntries(tags.map(tag => [tag, (element: HTMLElement) => {
            const attributes = tag === 'a' ? sharedAttributes : [...sharedAttributes, 'title'];
            if (formats.has(tag) && !attributes.some(key => element.hasAttribute(key))) return null;
            return {
                priority: 2 as const,
                conversion: () => {
                    const node = $fromElement(element);
                    if (!node) return {node};
                    const container = document.createElement('div');
                    container.append(element.cloneNode(false));
                    return {node: $setState(node, markup, sanitizeBootstrapHtml(container.innerHTML))};
                },
            };
        }]));
    }

    override isInline() { return true; }
    override createDOM() {
        const element = $inlineElement(this);
        return element instanceof HTMLElement && tags.includes(element.localName)
            ? element : document.createElement('span');
    }
    override updateDOM(previous: this) { return $getStateChange(this, previous, markup) !== null; }
}

function $fromElement(element: HTMLElement) {
    if (!(element instanceof HTMLAnchorElement)) return new SemanticInlineNode();
    const href = element.getAttribute('href');
    if (!href || !validContentUrl(href, true)) return null;
    return new InlineLinkNode(href, {target: element.target, title: element.title, rel: element.rel});
}
