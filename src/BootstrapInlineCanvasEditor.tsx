import { useEffect, useRef, useState } from 'react';
import { sanitizeBootstrapHtml } from './BootstrapInlineText';
import { MarkdownEditor } from './MarkdownEditor';
import { EditorActionIcon } from './EditorActionIcon';

export function BootstrapInlineCanvasEditor({ text, format, onChange, onClose }: Readonly<{
    text: string;
    format: 'plain' | 'html';
    onChange: (text: string) => void;
    onClose: () => void;
}>) {
    const source = format === 'html' ? sanitizeBootstrapHtml(text) : text.replace(/[\\`*_[\]<>]/g, String.raw`\$&`);
    const [markdown, setMarkdown] = useState(source);
    const emitted = useRef(text);
    useEffect(() => {
        if (text !== emitted.current) {
            emitted.current = text;
            setMarkdown(source);
        }
    }, [text, source]);
    return (
        <div className="lesson-inline-editor" data-puck-overlay-portal="true"
            onPointerDown={(event) => event.stopPropagation()}
            onKeyDownCapture={(event) => {
                if (event.key === 'Escape') {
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
