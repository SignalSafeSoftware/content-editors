import { HistoryExtension } from '@lexical/history';
import { LinkExtension } from '@lexical/link';
import { CheckListExtension, ListExtension } from '@lexical/list';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalExtensionComposer } from '@lexical/react/LexicalExtensionComposer';
import { RichTextExtension } from '@lexical/rich-text';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { $createNodeSelection, $createParagraphNode, $createTextNode, $getRoot, $isTextNode, $setSelection, defineExtension, KEY_DOWN_COMMAND, type LexicalEditor } from 'lexical';
import { useEffect } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { LexicalToolbar } from '../../../src/rich-text/LexicalToolbar';

afterEach(cleanup);

function setup(options: { metadata?: boolean; minimal?: boolean; disabled?: boolean; showLinkControl?: boolean } = {}) {
    let editor: LexicalEditor;
    function Fixture() {
        const [instance] = useLexicalComposerContext();
        useEffect(() => { editor = instance; }, [instance]);
        return <LexicalToolbar metadata={false} minimal={false} disabled={false} showLinkControl
            toolbarEnd={<button type="button">Done editing</button>} {...options} />;
    }
    const extension = defineExtension({
        name: 'toolbar',
        dependencies: [RichTextExtension, HistoryExtension, LinkExtension, ListExtension, CheckListExtension],
    });
    render(<LexicalExtensionComposer extension={extension} contentEditable={null}>
        <Fixture />
    </LexicalExtensionComposer>);
    act(() => editor.update(() => {
        const text = $createTextNode('Sample');
        $getRoot().clear().append($createParagraphNode().append(text));
        text.select(0, 6);
    }, { discrete: true }));
    return editor!;
}

const button = (name: string) => screen.getByRole('button', { name });
const block = (editor: LexicalEditor) => editor.getEditorState().read(() => $getRoot().getFirstChild()?.getType());

it('restores the range after keyboard focus leaves the editor and applies the selected format', async () => {
    const editor = setup();
    act(() => editor.update(() => $setSelection(null), { discrete: true }));
    fireEvent.click(button('Bold'));
    await waitFor(() => expect(button('Bold')).toHaveAttribute('aria-pressed', 'true'));
    expect(editor.getEditorState().read(() => {
        const text = $getRoot().getFirstDescendant();
        return $isTextNode(text) && text.hasFormat('bold');
    })).toBe(true);
    fireEvent.click(button('Bulleted list'));
    await waitFor(() => expect(block(editor)).toBe('list'));
    fireEvent.click(button('Bulleted list'));
    await waitFor(() => expect(block(editor)).toBe('paragraph'));
});

it('restricts metadata headings and omits rich-only controls', async () => {
    const editor = setup({ metadata: true });
    expect(screen.queryByRole('button', { name: /Underline|Check list|Create link|Inline code/ })).toBeNull();
    fireEvent.click(screen.getByRole('combobox', { name: 'Block type' }));
    expect(screen.getAllByRole('option').map(o => o.textContent)).toEqual(['Paragraph', 'Heading 2', 'Heading 3', 'Quote']);
    fireEvent.click(screen.getByRole('option', { name: 'Heading 2' }));
    await waitFor(() => expect(block(editor)).toBe('heading'));
});

it('rejects executable URLs and allows a safe link to be edited and removed', async () => {
    const editor = setup({ minimal: true });
    expect(screen.queryByRole('combobox')).toBeNull();
    const firstType = () => editor.getEditorState().read(() => $getRoot().getFirstDescendant()?.getParent()?.getType());
    fireEvent.click(button('Create link'));
    const input = screen.getByRole('textbox', { name: 'Link URL' });
    expect(input).toHaveFocus();
    expect(button('Create link')).toHaveAttribute('aria-controls', screen.getByRole('group', {name: 'Edit link'}).id);
    fireEvent.change(input, { target: { value: 'javascript:alert(1)' } });
    expect(button('Apply link')).toBeDisabled();
    expect(input).toHaveAccessibleDescription('Enter a valid link destination.');
    expect(screen.queryByRole('link')).toBeNull();
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(firstType()).toBe('paragraph');
    fireEvent.change(input, { target: { value: 'https://example.org' } });
    expect(input).not.toHaveAttribute('aria-describedby');
    fireEvent.change(screen.getByLabelText('Link title'), { target: { value: 'Read more' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => expect(firstType()).toBe('link'));
    fireEvent.click(button('Edit link'));
    expect(screen.getByLabelText('Link URL')).toHaveValue('https://example.org');
    expect(screen.getByLabelText('Link title')).toHaveValue('Read more');
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://example.org/');
    expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
    fireEvent.change(screen.getByLabelText('Anchor text'), { target: { value: 'Docs' } });
    fireEvent.click(button('Apply link'));
    await waitFor(() => expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Docs'));
    act(() => { editor.dispatchCommand(KEY_DOWN_COMMAND, new KeyboardEvent('keydown', { key: 'K', metaKey: true })); });
    expect(screen.getByLabelText('Link URL')).toHaveValue('https://example.org');
    fireEvent.change(screen.getByLabelText('Link URL'), { target: { value: '/docs' } });
    await act(async () => { fireEvent.click(button('Apply link')); });
    expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Docs');
    fireEvent.click(button('Edit link'));
    expect(screen.getByLabelText('Link URL')).toHaveValue('/docs');
    fireEvent.click(button('Remove link'));
    await waitFor(() => expect(firstType()).toBe('paragraph'));
});

it('respects disabled and link-control settings while retaining the host slot', () => {
    setup({ disabled: true, showLinkControl: false });
    expect(button('Bold')).toBeDisabled();
    expect(screen.getByRole('combobox')).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Create link' })).toBeNull();
    expect(button('Done editing')).toBeEnabled();
});

it('keeps undo and redo local to the text field', async () => {
    const editor = setup();
    fireEvent.click(button('Check list'));
    await waitFor(() => expect(block(editor)).toBe('list'));
    fireEvent.click(button('Undo typing'));
    await waitFor(() => expect(block(editor)).toBe('paragraph'));
    fireEvent.click(button('Redo typing'));
    await waitFor(() => expect(block(editor)).toBe('list'));
});

it('inserts a URL as the label at a collapsed caret and blocks edits in read-only mode', async () => {
    const editor = setup();
    act(() => editor.update(() => { $getRoot().selectEnd(); }, { discrete: true }));
    fireEvent.click(button('Create link'));
    fireEvent.change(screen.getByLabelText('Link URL'), { target: { value: '/help' } });
    fireEvent.click(button('Apply link'));
    await waitFor(() => expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Sample/help'));
    act(() => editor.setEditable(false));
    expect(button('Italic')).toBeDisabled();
});

it('converts a paragraph to a quote and back without changing its text', async () => {
    const editor = setup();
    for (const name of ['Quote', 'Paragraph']) {
        const toggle = screen.getByRole('combobox');
        fireEvent.click(toggle);
        fireEvent.click(screen.getByRole('option', { name }));
        await waitFor(() => expect(toggle).toHaveTextContent(name));
        expect(block(editor)).toBe(name.toLowerCase());
        expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Sample');
    }
});

it('opens the link field only for modified K and lets Escape and Cancel discard the draft', () => {
    const editor = setup();
    function key(key: string, ctrlKey = false) {
        const event = new KeyboardEvent('keydown', { key, ctrlKey, cancelable: true });
        act(() => { editor.dispatchCommand(KEY_DOWN_COMMAND, event); });
        return event.defaultPrevented;
    }
    expect(key('k')).toBe(false);
    expect(key('o', true)).toBe(false);
    expect(key('k', true)).toBe(true);
    const input = screen.getByLabelText('Link URL');
    fireEvent.change(input, { target: { value: '/draft' } });
    fireEvent.keyDown(button('Cancel'), { key: 'Enter' });
    expect(input).toBeInTheDocument();
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).not.toBeInTheDocument();
    fireEvent.click(button('Create link'));
    expect(screen.getByLabelText('Link URL')).toHaveValue('');
    fireEvent.click(button('Cancel'));
    expect(screen.queryByLabelText('Link URL')).toBeNull();
});

it('resolves relative previews against the page and limits navigation to supported schemes', () => {
    setup();
    const base = document.createElement('base');
    base.href = 'https://unrelated.example/';
    document.head.append(base);
    try {
        fireEvent.click(button('Create link'));
        const input = screen.getByLabelText('Link URL');
        for (const value of ['/guide', '#anchor', 'mailto:a@example.test', 'tel:15550123']) {
            fireEvent.change(input, { target: { value } });
            expect(screen.getByRole('link')).toHaveAttribute('href', new URL(value, window.location.href).href);
        }
        for (const value of ['//example.org', '/' + 'a'.repeat(2048)]) {
            fireEvent.change(input, { target: { value } });
            expect(screen.queryByRole('link')).toBeNull();
            expect(button('Apply link')).toBeDisabled();
        }
    } finally {
        base.remove();
    }
});

it('rejects local previews in a document without an HTTP base', () => {
    setup();
    fireEvent.click(button('Create link'));
    const input = screen.getByLabelText('Link URL');
    vi.stubGlobal('window', Object.create(window, { location: { value: { href: 'about:blank' } } }));
    try {
        for (const value of ['#anchor', '/guide']) {
            fireEvent.change(input, { target: { value } });
            expect(screen.queryByRole('link')).toBeNull();
            expect(button('Apply link')).toBeDisabled();
        }
    } finally {
        vi.unstubAllGlobals();
    }
});

it('announces link copy success and offers manual copy if permission is denied', async () => {
    setup();
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('Denied'));
    vi.stubGlobal('navigator', Object.assign(Object.create(navigator), { clipboard: { writeText } }));
    try {
        fireEvent.click(button('Create link'));
        fireEvent.change(screen.getByLabelText('Link URL'), { target: { value: '/guide' } });
        fireEvent.click(button('Copy link'));
        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Copied'));
        expect(writeText).toHaveBeenCalledWith('/guide');
        fireEvent.click(button('Copy link'));
        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('manually'));
    } finally {
        vi.unstubAllGlobals();
    }
});

it('discards link drafts on non-text selection and can start fresh after replacement', async () => {
    const editor = setup();
    fireEvent.click(button('Create link'));
    act(() => editor.update(() => {
        const selection = $createNodeSelection();
        selection.add($getRoot().getFirstChildOrThrow().getKey());
        $setSelection(selection);
    }, { discrete: true }));
    expect(screen.queryByLabelText('Link URL')).toBeNull();
    await act(async () => { fireEvent.click(button('Numbered list')); });
    expect(block(editor)).toBe('paragraph');
    act(() => editor.update(() => {
        $getRoot().clear().append($createParagraphNode());
        $setSelection(null);
    }, { discrete: true }));
    fireEvent.click(button('Create link'));
    fireEvent.change(screen.getByLabelText('Link URL'), { target: { value: '/home' } });
    fireEvent.change(screen.getByLabelText('Anchor text'), { target: { value: 'Home' } });
    fireEvent.click(button('Apply link'));
    await waitFor(() => expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Home'));
});

it('ignores a pending block choice when the host locks the field', async () => {
    const editor = setup();
    fireEvent.click(screen.getByRole('combobox'));
    const quote = screen.getByRole('option', { name: 'Quote' });
    act(() => editor.setEditable(false));
    await act(async () => { fireEvent.click(quote); });
    expect(block(editor)).toBe('paragraph');
    act(() => editor.setEditable(true));
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false');
});

it('does not apply a stale range when a host edit removes its far endpoint', async () => {
    const editor = setup();
    act(() => editor.update(() => {
        const first = $createTextNode('Keep');
        const last = $createTextNode('Remove');
        $getRoot().clear().append($createParagraphNode().append(first), $createParagraphNode().append(last));
        const selection = first.select(0, 0);
        selection.focus.set(last.getKey(), 6, 'text');
    }, { discrete: true }));
    act(() => editor.update(() => {
        $setSelection(null);
        $getRoot().getLastChildOrThrow().remove();
    }, { discrete: true }));
    await act(async () => { fireEvent.click(button('Bulleted list')); });
    expect(block(editor)).toBe('paragraph');
    expect(editor.getEditorState().read(() => $getRoot().getTextContent())).toBe('Keep');
});

it('lets composition finish and cancels from the open and copy actions', () => {
    setup();
    for (const action of ['link','button'] as const) {
        fireEvent.click(button('Create link'));
        const input = screen.getByLabelText('Link URL');
        fireEvent.change(input, { target: { value: '/draft' } });
        fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
        expect(input).toBeInTheDocument();
        const control = action === 'link' ? screen.getByRole('link') : button('Copy link');
        control.focus();
        expect(control).toHaveFocus();
        fireEvent.keyDown(control, { key: 'Escape' });
        expect(input).not.toBeInTheDocument();
    }
});

it('does not reopen a link draft when editing is restored', () => {
    const editor = setup();
    fireEvent.click(button('Create link'));
    fireEvent.change(screen.getByLabelText('Link URL'), { target: {value:'/draft'} });
    act(() => editor.setEditable(false));
    expect(screen.queryByLabelText('Link URL')).toBeNull();
    act(() => editor.setEditable(true));
    expect(button('Create link')).toHaveAttribute('aria-expanded','false');
    expect(screen.queryByLabelText('Link URL')).toBeNull();
});

it('discards a draft when focus returns to the document', () => {
    const editor = setup();
    const root = document.createElement('div');
    act(() => editor.setRootElement(root));
    fireEvent.click(button('Create link'));
    const input = screen.getByLabelText('Link URL');
    fireEvent.blur(input, {relatedTarget:root});
    expect(input).not.toBeInTheDocument();
});

it('ignores the rest of a canvas opening click sequence but permits repeated toolbar commands', async () => {
    setup();
    const code = button('Inline code');
    expect(fireEvent.mouseDown(code, { detail: 2 })).toBe(false);
    expect(fireEvent.click(code, { detail: 2 })).toBe(false);
    expect(code).toHaveAttribute('aria-pressed', 'false');
    expect(fireEvent.mouseDown(code, { detail: 1 })).toBe(true);
    fireEvent.click(code, { detail: 1 });
    await waitFor(() => expect(code).toHaveAttribute('aria-pressed', 'true'));
    fireEvent.mouseDown(code, { detail: 2 });
    fireEvent.click(code, { detail: 2 });
    await waitFor(() => expect(code).toHaveAttribute('aria-pressed', 'false'));
});
