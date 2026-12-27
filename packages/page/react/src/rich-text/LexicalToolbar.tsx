import { $createLinkNode, $isLinkNode, TOGGLE_LINK_COMMAND } from '@lexical/link';
import {
    $isListNode, INSERT_CHECK_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND,
    INSERT_UNORDERED_LIST_COMMAND, REMOVE_LIST_COMMAND,
} from '@lexical/list';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useLexicalEditable } from '@lexical/react/useLexicalEditable';
import { $createHeadingNode, $createQuoteNode, $isHeadingNode, $isQuoteNode } from '@lexical/rich-text';
import { $setBlocksType } from '@lexical/selection';
import {
    $createParagraphNode, $createTextNode, $findMatchingParent, $getNodeByKey, $getRoot, $getSelection,
    $isRangeSelection, $isTextNode, $setSelection, CAN_REDO_COMMAND, CAN_UNDO_COMMAND, COMMAND_PRIORITY_LOW,
    FORMAT_TEXT_COMMAND, KEY_DOWN_COMMAND, mergeRegister, REDO_COMMAND, UNDO_COMMAND,
    type RangeSelection,
} from 'lexical';
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Dropdown } from 'react-bootstrap';
import { ReadableDropdownSurface } from '../appearance/contrast/ReadableDropdownSurface';
import { ReadableDropdownToggle } from '../appearance/contrast/ReadableDropdownToggle';
import { $blockDetails, BlockTools } from './BlockTools';
import { validContentUrl } from './inlineMarkup';

function focusLink(element: HTMLInputElement | null) { element?.focus(); }

function linkDestination(url: string | null) {
    if (!url || url.length > 2048 || !validContentUrl(url, true)) return null;
    // Resolve local links against the host page, independent of an injected base element.
    try {
        const target = new URL(url, window.location.href);
        return ['https:', 'http:', 'mailto:', 'tel:'].includes(target.protocol) ? target : null;
    } catch {
        return null;
    }
}

function LinkActions({ url, target, onKeyDown }: Readonly<{ url: string; target: URL; onKeyDown: (event: KeyboardEvent<HTMLElement>) => void }>) {
    const [message, setMessage] = useState('');
    async function copy() {
        try {
            await navigator.clipboard.writeText(url);
            setMessage('Copied');
        } catch {
            setMessage('Select the URL above to copy it manually.');
        }
    }
    return <>
        <a onKeyDown={onKeyDown} className="btn btn-sm" href={target.href} target="_blank" rel="noopener noreferrer">Open link in new tab</a>
        <button onKeyDown={onKeyDown} className="btn btn-sm" type="button" onClick={copy}>Copy link</button>
        <output>{message}</output>
    </>;
}

function toggleProps(pressed: boolean) {
    return {
        className: pressed ? 'btn btn-sm bg-primary-subtle text-primary-emphasis' : 'btn btn-sm',
        'aria-pressed': pressed,
        'data-state': pressed ? 'on' : 'off',
    };
}

const formats = [
    ['bold', 'Bold', 'strong', 'B'], ['italic', 'Italic', 'em', 'I'],
    ['underline', 'Underline', 'u', 'U'], ['code', 'Inline code', 'code', '</>'],
] as const;
const lists = [
    ['bullet', 'Bulleted list', '• List', INSERT_UNORDERED_LIST_COMMAND],
    ['number', 'Numbered list', '1. List', INSERT_ORDERED_LIST_COMMAND],
    ['check', 'Check list', '☑ List', INSERT_CHECK_LIST_COMMAND],
] as const;
const blocks = ['paragraph', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'quote'] as const;
type Block = typeof blocks[number];

function blockName(block: Block) {
    if (block === 'paragraph') return 'Paragraph';
    if (block === 'quote') return 'Quote';
    return `Heading ${block[1]}`;
}

function $controls(selection: RangeSelection) {
    const node = selection.anchor.getNode();
    const block = $findMatchingParent(node, n => $isHeadingNode(n) || $isQuoteNode(n));
    let blockType: Block = 'paragraph';
    if ($isHeadingNode(block)) blockType = block.getTag();
    else if ($isQuoteNode(block)) blockType = 'quote';
    const list = $findMatchingParent(node, $isListNode);
    const link = $findMatchingParent(node, $isLinkNode);
    return {
        details: $blockDetails(node),
        block: blockType,
        list: $isListNode(list) ? list.getListType() : null,
        link: $isLinkNode(link) ? link.getURL() : null,
        title: $isLinkNode(link) ? link.getTitle() : null,
        anchor: $isLinkNode(link) ? link.getChildrenSize() === 1 : selection.isCollapsed(),
        text: $isLinkNode(link) ? link.getTextContent() : '',
        pressed: formats.map(([format]) => selection.hasFormat(format)),
    };
}

interface ToolbarProps {
    metadata: boolean;
    minimal: boolean;
    showLinkControl: boolean;
    toolbarEnd: ReactNode;
    disabled: boolean;
}

export function LexicalToolbar({ metadata, minimal, showLinkControl, toolbarEnd, disabled }: Readonly<ToolbarProps>) {
    const [editor] = useLexicalComposerContext();
    const editable = useLexicalEditable();
    const locked = disabled || !editable;
    const links = !metadata && showLinkControl && !locked;
    const [active, setActive] = useState<ReturnType<typeof $controls>>();
    const [expanded, setExpanded] = useState(false);
    const [undo, setUndo] = useState(false);
    const [redo, setRedo] = useState(false);
    const [url, setUrl] = useState<string | null>(null);
    const titleInput = useRef<HTMLInputElement>(null);
    const anchorInput = useRef<HTMLInputElement>(null);
    const range = useRef<RangeSelection | null>(null);
    const pressedHere = useRef(false);
    const menu = useId();
    const linkPanel = useId();
    const linkError = useId();
    const block = active?.block ?? 'paragraph';
    const destination = linkDestination(url);

    // A permission change dismisses drafts so restoring access cannot reopen stale controls.
    if (!links && url !== null) setUrl(null);
    if (locked && expanded) setExpanded(false);

    useEffect(() => mergeRegister(
        editor.registerCommand(CAN_UNDO_COMMAND, value => { setUndo(value); return false; }, COMMAND_PRIORITY_LOW),
        editor.registerCommand(CAN_REDO_COMMAND, value => { setRedo(value); return false; }, COMMAND_PRIORITY_LOW),
        editor.registerCommand(KEY_DOWN_COMMAND, event => {
            if (!links || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return false;
            event.preventDefault();
            setUrl(active?.link ?? '');
            return true;
        }, COMMAND_PRIORITY_LOW),
        editor.registerUpdateListener(({ editorState }) => editorState.read(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
                range.current = selection.clone();
                setActive($controls(selection));
            } else if (selection || (range.current && !$getNodeByKey(range.current.anchor.key))) {
                range.current = null;
                setActive(undefined);
                setUrl(null);
            }
        })),
    ), [editor, links, active?.link]);

    // Preserve the range when focus moves to a toolbar control by keyboard.
    function apply(action: (selection: RangeSelection) => void) {
        if (locked) return;
        editor.update(() => {
            if ($getSelection() && !range.current) return;
            const selection = range.current ?? $getRoot().selectEnd();
            if (!$getNodeByKey(selection.anchor.key) || !$getNodeByKey(selection.focus.key)) return;
            const restored = selection.clone();
            $setSelection(restored);
            action(restored);
        });
        editor.focus();
    }

    function saveLink(value: string | null) {
        if (value !== null && !destination) return;
        const title = titleInput.current?.value || null;
        const label = anchorInput.current?.value;
        setUrl(null);
        apply(selection => {
            const current = $findMatchingParent(selection.anchor.getNode(), $isLinkNode);
            if (value && $isLinkNode(current)) {
                current.setURL(value).setTitle(title);
                const text = current.getFirstChild();
                if (label && $isTextNode(text) && label !== text.getTextContent()) {
                    text.setTextContent(label).select(0, label.length);
                }
            } else if (value && selection.isCollapsed()) {
                const link = $createLinkNode(value, { title }).append($createTextNode(label || value));
                selection.insertNodes([link]);
                link.selectNext();
            } else {
                editor.dispatchCommand(TOGGLE_LINK_COMMAND, value ? { url: value, title } : null);
            }
        });
    }

    function handleLinkKey(event: KeyboardEvent<HTMLElement>) {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
            event.preventDefault();
            saveLink(url);
        } else if (event.key === 'Escape') {
            event.stopPropagation();
            setUrl(null);
            editor.focus();
        }
    }

    // Opening a canvas field can put a new button under the second click.
    // Keep focus on the text until a click sequence starts on this toolbar.
    function guardOpeningClick(event: MouseEvent) {
        if (event.detail === 1) pressedHere.current = true;
        if (event.detail > 1 && !pressedHere.current) {
            event.preventDefault();
            event.stopPropagation();
        }
    }

    return <div className={metadata ? 'content-metadata-toolbar' : 'content-text-toolbar'}
        onMouseDownCapture={guardOpeningClick} onClickCapture={guardOpeningClick}>
        <fieldset aria-label="Text formatting" className="d-flex flex-wrap align-items-center gap-1">
            <button className="btn btn-sm" type="button" title="Undo typing" aria-label="Undo typing" disabled={locked || !undo}
                onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}>↶</button>
            <button className="btn btn-sm" type="button" title="Redo typing" aria-label="Redo typing" disabled={locked || !redo}
                onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}>↷</button>
            {!minimal && <Dropdown show={expanded && !locked} onToggle={setExpanded} focusFirstItemOnShow="keyboard">
                <Dropdown.Toggle as={ReadableDropdownToggle} disabled={locked} role="combobox" aria-expanded={expanded && !locked} aria-controls={expanded ? menu : undefined}
                    aria-label="Block type" aria-haspopup="listbox" variant="" size="sm" className="bg-body">
                    {blockName(block)}
                </Dropdown.Toggle>
                <Dropdown.Menu id={menu} role="listbox" aria-label="Block type" as={ReadableDropdownSurface} className="bg-body text-body">
                    {blocks.filter(b => !metadata || !b.startsWith('h') || b === 'h2' || b === 'h3').map(b =>
                        <Dropdown.Item key={b} as="button" type="button" role="option" aria-selected={block === b}
                            onClick={() => apply(selection => $setBlocksType(selection, () => {
                                if (b === 'paragraph') return $createParagraphNode();
                                if (b === 'quote') return $createQuoteNode();
                                return $createHeadingNode(b);
                            }))}>{blockName(b)}</Dropdown.Item>)}
                </Dropdown.Menu>
            </Dropdown>}
            {formats.slice(0, metadata ? 2 : formats.length).map(([format, label, Icon, symbol], i) =>
                <button type="button" key={format} title={label} aria-label={label}
                    disabled={locked} {...toggleProps(active?.pressed[i] ?? false)}
                    onClick={() => apply(() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, format))}><Icon>{symbol}</Icon></button>)}
            {!minimal && lists.slice(0, metadata ? 2 : lists.length).map(([type, label, icon, command]) =>
                <button type="button" key={type} title={label} aria-label={label}
                    disabled={locked} {...toggleProps(active?.list === type)}
                    onClick={() => apply(() => editor.dispatchCommand(active?.list === type ? REMOVE_LIST_COMMAND : command, undefined))}>{icon}</button>)}
            {!metadata && showLinkControl && <button type="button" className="btn btn-sm" disabled={locked}
                aria-keyshortcuts="Control+K Meta+K" aria-expanded={url !== null && links} aria-controls={url === null ? undefined : linkPanel} onClick={() => setUrl(active?.link ?? '')}>{active?.link ? 'Edit link' : 'Create link'}</button>}
            {toolbarEnd}
        </fieldset>
        {!metadata && !minimal && !locked && active && <BlockTools {...active.details} apply={apply} />}
        {links && url !== null && <fieldset aria-label="Edit link" id={linkPanel} data-lexical-link=""
            className="d-flex flex-wrap gap-1"
            onBlur={event => { if (event.relatedTarget && event.relatedTarget === editor.getRootElement()) setUrl(null); }}>
            <input onKeyDown={handleLinkKey} className="form-control form-control-sm" aria-label="Link URL" placeholder="Link URL" ref={focusLink}
                value={url} onChange={event => setUrl(event.target.value)} aria-invalid={Boolean(url) && !destination} aria-describedby={url && !destination ? linkError : undefined} />
            {(active?.anchor ?? true) && <input onKeyDown={handleLinkKey} className="form-control form-control-sm" aria-label="Anchor text"
                placeholder="Anchor text" ref={anchorInput} defaultValue={active?.text} />}
            <input onKeyDown={handleLinkKey} className="form-control form-control-sm" aria-label="Link title" placeholder="Link title"
                ref={titleInput} defaultValue={active?.title ?? ''} />
            {destination && <LinkActions key={url} url={url} target={destination} onKeyDown={handleLinkKey} />}
            {url && !destination && <span id={linkError} role="alert">Enter a valid link destination.</span>}
            <button onKeyDown={handleLinkKey} type="button" className="btn btn-sm" disabled={!destination} onClick={() => saveLink(url)}>Apply link</button>
            {active?.link && <button onKeyDown={handleLinkKey} type="button" className="btn btn-sm" onClick={() => saveLink(null)}>Remove link</button>}
            <button onKeyDown={handleLinkKey} type="button" className="btn btn-sm" onClick={() => { setUrl(null); editor.focus(); }}>Cancel</button>
        </fieldset>}
    </div>;
}
