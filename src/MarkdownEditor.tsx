import { useEffect, useId, useRef, type ReactNode } from 'react';
import {
    MDXEditor,
    type MDXEditorMethods,
    BlockTypeSelect,
    BoldItalicUnderlineToggles,
    ListsToggle,
    UndoRedo,
    CreateLink,
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    linkPlugin,
    linkDialogPlugin,
    tablePlugin,
    thematicBreakPlugin,
    codeBlockPlugin,
    codeMirrorPlugin,
    markdownShortcutPlugin,
    toolbarPlugin,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import '@signalsafe/learning-react/styles.css';

export function MarkdownEditor({
    label,
    markdown,
    disabled,
    focusOnMount = false,
    hideLabel = false,
    toolbarEnd,
    onChange,
    onHtmlChange,
}: Readonly<{
    label: string;
    markdown: string;
    disabled?: boolean;
    focusOnMount?: boolean;
    hideLabel?: boolean;
    toolbarEnd?: ReactNode;
    onChange: (markdown: string) => void;
    onHtmlChange?: (html: string) => void;
}>) {
    const labelId = useId();
    const editor = useRef<MDXEditorMethods>(null);
    useEffect(() => {
        if (!focusOnMount) return;
        // Used only after the author explicitly enters inline editing.
        const frame = requestAnimationFrame(() => editor.current?.focus());
        return () => cancelAnimationFrame(frame);
    }, [focusOnMount]);
    useEffect(() => {
        if (editor.current && editor.current.getMarkdown() !== markdown)
            editor.current.setMarkdown(markdown);
    }, [markdown]);
    return (
        <section className="lesson-metadata-field mb-3" aria-labelledby={labelId}>
            <span id={labelId} className={hideLabel ? 'visually-hidden' : 'form-label d-block'}>
                {label}
            </span>
            <MDXEditor
                ref={editor}
                markdown={markdown}
                readOnly={disabled}
                suppressHtmlProcessing={!onHtmlChange}
                className="lesson-metadata-editor"
                contentEditableClassName="lesson-metadata-content"
                translation={(key, fallback, values) =>
                    key === 'contentArea.editableMarkdown'
                        ? label
                        : Object.entries(values ?? {}).reduce(
                              (text, [name, value]) =>
                                  typeof value === 'string' || typeof value === 'number'
                                      ? text.replaceAll(`{{${name}}}`, String(value))
                                      : text,
                              fallback
                          )
                }
                onChange={(value, initialNormalization) => {
                    if (!disabled && !initialNormalization) {
                        onChange(value);
                        if (onHtmlChange && editor.current)
                            onHtmlChange(editor.current.getContentEditableHTML());
                    }
                }}
                plugins={[
                    headingsPlugin(),
                    listsPlugin(),
                    quotePlugin(),
                    linkPlugin(),
                    linkDialogPlugin(),
                    tablePlugin(),
                    thematicBreakPlugin(),
                    codeBlockPlugin(),
                    codeMirrorPlugin({
                        codeBlockLanguages: {
                            '': 'Plain text',
                            js: 'JavaScript',
                            ts: 'TypeScript',
                            json: 'JSON',
                            python: 'Python',
                        },
                    }),
                    markdownShortcutPlugin(),
                    toolbarPlugin({
                        toolbarClassName: 'lesson-metadata-toolbar',
                        toolbarContents: () => (
                            <>
                                <UndoRedo />
                                <BlockTypeSelect />
                                <BoldItalicUnderlineToggles />
                                <ListsToggle />
                                <CreateLink />
                                {toolbarEnd}
                            </>
                        ),
                    }),
                ]}
            />
        </section>
    );
}
