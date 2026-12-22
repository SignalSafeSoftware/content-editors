import { HorizontalRuleExtension } from '@lexical/extension';
import { HistoryExtension } from '@lexical/history';
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html';
import { LinkExtension, LinkNode } from '@lexical/link';
import { CheckListExtension, ListExtension } from '@lexical/list';
import { $convertFromMarkdownString, $convertToMarkdownString, type Transformer } from '@lexical/markdown';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalExtensionComposer } from '@lexical/react/LexicalExtensionComposer';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import { RichTextExtension } from '@lexical/rich-text';
import { TableExtension } from '@lexical/table';
import {
    $addUpdateTag, $createParagraphNode, $getRoot, $setSelection, CLEAR_HISTORY_COMMAND,
    configExtension, defineExtension, SKIP_DOM_SELECTION_TAG, type LexicalEditor,
} from 'lexical';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { sanitizeBootstrapHtml } from './BootstrapInlineText';
import { validContentUrl } from './inlineMarkup';
import { metadataTransformers, nodes, transformers } from './lexicalMarkdown';
import { LexicalToolbar } from './LexicalToolbar';
import { InlineLinkNode, SemanticInlineNode } from './SemanticInlineNode';
import { codeExtensions, codeHighlight } from './codeEditing';
import './lexicalField.css';

interface FieldProps {
    label: string;
    markdown: string;
    onChange: (value: string) => void;
    onHtmlChange?: ((html: string) => void) | undefined;
    disabled?: boolean | undefined;
    placeholder?: string | undefined;
    onBlur?: (() => void) | undefined;
    metadata?: boolean;
    minimal?: boolean;
    showLinkControl?: boolean;
    toolbarEnd?: ReactNode;
    focusOnMount?: boolean;
}

const external = 'content-editor:external';
const safeLink = (url: string) => validContentUrl(url, true);

function $load(editor: LexicalEditor, value: string, rules: Transformer[], html: boolean) {
    $addUpdateTag(external);
    if (html && /<[a-z]/i.test(value)) {
        const doc = new DOMParser().parseFromString(sanitizeBootstrapHtml(value), 'text/html');
        doc.body.style.whiteSpace = 'pre-wrap';
        const paragraph = $createParagraphNode();
        $getRoot().clear().append(paragraph);
        paragraph.append(...$generateNodesFromDOM(editor, doc));
    } else {
        $convertFromMarkdownString(value, rules);
    }
    $setSelection(null);
}

function EditorStateSync({ markdown, onChange, onHtmlChange, disabled, metadata, focusOnMount }: Readonly<FieldProps>) {
    const [editor] = useLexicalComposerContext();
    const last = useRef(markdown);
    const html = Boolean(onHtmlChange);
    const rules = metadata ? metadataTransformers : transformers;
    useLayoutEffect(() => {
        editor.setEditable(!disabled);
    }, [disabled, editor]);
    useLayoutEffect(() => {
        if (last.current === markdown) return;
        last.current = markdown;
        editor.update(() => $load(editor, markdown, rules, html), {
            discrete: true, tag: [external, SKIP_DOM_SELECTION_TAG],
        });
        editor.dispatchCommand(CLEAR_HISTORY_COMMAND, undefined);
    }, [editor, html, markdown, rules]);
    useEffect(() => {
        if (!focusOnMount || disabled) return;
        const frame = requestAnimationFrame(() => editor.focus());
        return () => cancelAnimationFrame(frame);
    }, [editor, focusOnMount, disabled]);
    useLayoutEffect(() => editor.registerUpdateListener(({editorState, dirtyElements, dirtyLeaves, tags}) => {
        if (disabled || tags.has(external) || (!dirtyElements.size && !dirtyLeaves.size)) return;
        const result = editorState.read(() => ({
            value: $convertToMarkdownString(rules),
            markup: html ? sanitizeBootstrapHtml($generateHtmlFromNodes(editor)) : '',
        }), { editor });
        last.current = result.value;
        onChange(result.value);
        onHtmlChange?.(result.markup);
    }), [disabled, editor, html, onChange, onHtmlChange, rules]);
    return null;
}

export function LexicalField(props: Readonly<FieldProps>) {
    const { label, markdown, metadata = false, minimal = false, disabled = false,
        toolbarEnd, showLinkControl = true, onHtmlChange, placeholder, onBlur } = props;
    const rules = metadata ? metadataTransformers : transformers;
    const [extension] = useState(() => defineExtension({
        name: 'ContentEditor/Markdown',
        nodes: onHtmlChange ? [...nodes, SemanticInlineNode, InlineLinkNode] : nodes,
        editable: !disabled,
        dependencies: [
            RichTextExtension, ListExtension, HistoryExtension,
            configExtension(LinkExtension, {validateUrl: safeLink}),
            ...(metadata ? [] : [...codeExtensions, CheckListExtension, HorizontalRuleExtension,
                configExtension(TableExtension, { hasCellMerge: false, hasCellBackgroundColor: false })]),
        ],
        theme: {
            codeHighlight,
            text: { underline: 'text-decoration-underline', strikethrough: 'text-decoration-line-through',
                underlineStrikethrough: 'lexical-both', code: 'lexical-inline-code' },
            table: 'table table-bordered', tableScrollableWrapper: 'table-responsive',
            code: 'lexical-code', quote: 'blockquote', list: {checklist: 'lexical-checklist'},
        },
        register(editor) {
            return editor.registerNodeTransform(LinkNode, node => {
                if (!safeLink(node.getURL())) {
                    for (const child of node.getChildren()) node.insertBefore(child);
                    node.remove();
                }
            });
        },
        $initialEditorState: editor => $load(editor, markdown, rules, Boolean(onHtmlChange)),
    }));
    return (
        <LexicalExtensionComposer extension={extension} contentEditable={null}>
            <EditorStateSync {...props} />
            <LexicalToolbar metadata={metadata} minimal={minimal} showLinkControl={showLinkControl}
                toolbarEnd={toolbarEnd} disabled={disabled} />
            <div className="position-relative">
                <ContentEditable aria-label={label} aria-multiline={true} tabIndex={0} className={metadata ? 'content-metadata-content' : 'content-text-content'}
                    {...(onBlur ? {onBlur} : {})}
                    {...(placeholder ? {'aria-placeholder': placeholder, placeholder: <span className="lexical-placeholder">{placeholder}</span>} : {})}
                />
            </div>
            <MarkdownShortcutPlugin transformers={rules} />
        </LexicalExtensionComposer>
    );
}
