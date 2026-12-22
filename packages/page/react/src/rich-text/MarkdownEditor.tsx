import { useId, useRef, type ReactNode } from 'react';
import { useCanvasTheme } from '../appearance/CanvasTheme';
import { useEditorControlContrast } from '../appearance/contrast/useEditorControlContrast';
import { LexicalField } from './LexicalField';
import '../content-editor.css';

export function MarkdownEditor({
    label,
    markdown,
    disabled,
    focusOnMount = false,
    hideLabel = false,
    minimal = false,
    showLinkControl = true,
    toolbarEnd,
    onChange,
    onHtmlChange,
}: Readonly<{
    label: string;
    markdown: string;
    disabled?: boolean;
    focusOnMount?: boolean;
    hideLabel?: boolean;
    /** Inline formatting only; omit block and list toolbar controls. */
    minimal?: boolean;
    /** Show the link insertion control in the toolbar. */
    showLinkControl?: boolean;
    toolbarEnd?: ReactNode;
    onChange: (markdown: string) => void;
    onHtmlChange?: (html: string) => void;
}>) {
    const canvasTheme = useCanvasTheme();
    const paletteClasses = canvasTheme ? ` canvas-palette-${canvasTheme.theme} canvas-mode-${canvasTheme.colorMode}` : '';
    const labelId = useId();
    const contrast = useRef<HTMLElement>(null);
    useEditorControlContrast(contrast);
    return (
        <section ref={contrast} className="content-text-field" aria-labelledby={labelId}>
            <span id={labelId} className={hideLabel ? 'visually-hidden' : 'form-label d-block'}>
                {label}
            </span>
            <div className={`content-text-editor${paletteClasses}`}>
                <LexicalField label={label} markdown={markdown} disabled={disabled} focusOnMount={focusOnMount}
                    minimal={minimal} showLinkControl={showLinkControl} toolbarEnd={toolbarEnd}
                    onChange={onChange} onHtmlChange={onHtmlChange} />
            </div>
        </section>
    );
}
