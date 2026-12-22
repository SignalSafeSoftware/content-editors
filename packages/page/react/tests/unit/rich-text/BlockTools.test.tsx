import { $createLinkNode } from '@lexical/link';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
    $createParagraphNode, $createTextNode, $getRoot, getNearestEditorFromDOMNode, SKIP_DOM_SELECTION_TAG,
} from 'lexical';
import { afterEach, expect, it, vi } from 'vitest';
import { BlockTools } from '../../../src/rich-text/BlockTools';
import { MarkdownEditor } from '../../../src/rich-text/MarkdownEditor';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function open(markdown: string, focusOnMount = false) {
    const changed = vi.fn();
    render(<MarkdownEditor label="Document" markdown={markdown} onChange={changed} focusOnMount={focusOnMount} />);
    const field = screen.getByRole('textbox');
    const editor = getNearestEditorFromDOMNode(field);
    if (!editor) throw new Error('Missing editor');
    const update = (fn: () => void) => act(() => editor.update(fn, { discrete: true, tag: SKIP_DOM_SELECTION_TAG }));
    return { field, editor, changed, update };
}

it('restores the selected table cell when adding or removing rows and columns', async () => {
    const { field, update, changed } = open('| A | B |\n| --- | --- |\n| 1 | 2 |');
    for (const [name, rows, cols] of [['Add row',3,2], ['Add column',3,3], ['Delete column',3,2], ['Delete row',2,2]] as const) {
        update(() => { $getRoot().getAllTextNodes().at(-1)?.select(); });
        const button = screen.getByRole('button',{name});
        fireEvent.mouseDown(button);
        await act(async () => { fireEvent.click(button); });
        expect(field.querySelectorAll('tr')).toHaveLength(rows);
        expect(field.querySelector('tr')?.children).toHaveLength(cols);
        expect(changed.mock.lastCall?.[0]).toContain('---');
    }
});

it.each(['','python','toml'])('round-trips the code fence language %s and edits it', async language => {
    const { changed, update } = open('```'+language+'\nconst value = 1;\n```');
    update(() => { $getRoot().getAllTextNodes()[0].select(); });
    const choice = screen.getByRole('combobox', { name: 'Language' });
    expect(choice).toHaveValue(language);
    await act(async () => { fireEvent.change(choice, {target:{value:'ts'}}); });
    expect(changed.mock.lastCall?.[0]).toContain('```ts\nconst value = 1;');
});

it('keeps valid links and unwraps unsafe pasted destinations without deleting text', () => {
    const { field, changed, update } = open('');
    update(() => {
        $getRoot().clear().append($createParagraphNode().append(
            $createLinkNode('https://example.org').append($createTextNode('Good')),
            $createLinkNode('javascript:unsafe').append($createTextNode('Text')),
        ));
    });
    expect(field.querySelectorAll('a')).toHaveLength(1);
    expect(field.textContent).toBe('GoodText');
    expect(changed.mock.lastCall?.[0]).not.toContain('javascript:');
});

it('focuses only after mount without reporting a document change', async () => {
    const { editor, changed } = open('Ready', true);
    const focus = vi.spyOn(editor, 'focus');
    await act(async () => { await new Promise(requestAnimationFrame); });
    expect(focus).toHaveBeenCalledOnce();
    expect(changed).not.toHaveBeenCalled();
});

it('ignores a stale language action when the active block was replaced by prose', () => {
    const { changed, update, field } = open('Paragraph');
    render(<BlockTools inTable={false} language="js"
        apply={action => update(() => action($getRoot().selectStart()))} />);
    fireEvent.change(screen.getByRole('combobox', {name:'Language'}), {target:{value:'ts'}});
    expect(field.textContent).toBe('Paragraph');
    expect(changed).not.toHaveBeenCalled();
});
