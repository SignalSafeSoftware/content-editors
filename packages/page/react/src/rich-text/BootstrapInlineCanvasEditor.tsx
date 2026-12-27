import { useEffect, useRef, useState } from 'react';
import type { BootstrapBlock } from '../blocks/bootstrap/bootstrapRegistry';
import { blockText } from '../document/commands/authoringActions';
import { EditorActionIcon } from '../editor/chrome/EditorActionIcon';
import { sanitizeBootstrapHtml } from './BootstrapInlineText';
import { MarkdownEditor } from './MarkdownEditor';

export function isBootstrapInlineTextBlock(block: BootstrapBlock): block is Extract<BootstrapBlock, { type: 'Text' | 'CardTitle' | 'CardSubtitle' | 'CardText' | 'FormLabel' | 'InputGroupText' | 'DropdownHeader' }> {
    return block.type === 'Text' || block.type === 'CardTitle' || block.type === 'CardSubtitle' || block.type === 'CardText' || block.type === 'FormLabel' || block.type === 'InputGroupText' || block.type === 'DropdownHeader';
}

export function hasBootstrapInlineTextContent(block: BootstrapBlock): boolean {
    if (!isBootstrapInlineTextBlock(block)) return false;
    if (block.type === 'Text' && block.props.element === 'span' && block.props.format === 'html' && /^\s*(?:<br\s*\/?>\s*)+$/i.test(block.props.text)) return true;
    return Boolean(blockText(block.props.text).replace(/&nbsp;|&#160;/g, ' ').trim());
}

function canvasSource(text: string, format: 'plain' | 'html'): string {
    // Keep literal Markdown and entity-only HTML distinct without interpolating either into markup.
    if (typeof DOMParser === 'undefined') return '';
    // Start with a text node so the HTML parser retains leading spaces and whitespace entities.
    const doc = new DOMParser().parseFromString(format === 'html' ? 'x' + text : '', 'text/html');
    const span = doc.createElement('span');
    if (format === 'plain') span.textContent = text;
    else {
        const first = doc.body.firstChild!;
        first.textContent = first.textContent!.slice(1);
        while (doc.body.firstChild) span.appendChild(doc.body.firstChild);
    }
    return sanitizeBootstrapHtml(span.outerHTML);
}

export function BootstrapInlineCanvasEditor({ text, format, onChange, onClose }: Readonly<{
    text: string;
    format: 'plain' | 'html';
    onChange: (text: string) => void;
    onClose: () => void;
}>) {
    const [markdown, setMarkdown] = useState(() => canvasSource(text, format));
    const emitted = useRef(text);
    useEffect(() => {
        if (text !== emitted.current) {
            emitted.current = text;
            setMarkdown(canvasSource(text, format));
        }
    }, [text, format]);
    return (
        <div role="none" className="content-inline-editor" data-canvas-control="true"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => event.stopPropagation()}
            onKeyDownCapture={(event) => {
                if (event.key === 'Escape' && !(event.target instanceof Element && event.target.closest('[data-lexical-link], .content-text-toolbar .dropdown.show'))) {
                    event.preventDefault();
                    event.stopPropagation();
                    onClose();
                }
            }}>
            <MarkdownEditor label="Edit text on canvas" hideLabel focusOnMount
                markdown={markdown} onChange={setMarkdown}
                onHtmlChange={(html) => {
                    const safe = sanitizeBootstrapHtml(html);
                    emitted.current = safe;
                    onChange(safe);
                }}
                toolbarEnd={<button type="button" className="btn btn-sm btn-outline-primary ms-auto" aria-label="Done editing" title="Done editing" onClick={onClose}><EditorActionIcon action="done" /></button>}
            />
        </div>
    );
}
