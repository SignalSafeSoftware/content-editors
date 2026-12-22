import { act, cleanup, render, screen } from '@testing-library/react';
import { $getRoot, $setSelection, getNearestEditorFromDOMNode, KEY_DOWN_COMMAND, SKIP_DOM_SELECTION_TAG } from 'lexical';
import { afterEach, expect, it, vi } from 'vitest';
import { MarkdownEditor } from '../../../src/rich-text/MarkdownEditor';

afterEach(cleanup);

function open(markdown: string) {
    const changed = vi.fn();
    render(<MarkdownEditor label="Author" markdown={markdown} onChange={changed} />);
    const field = screen.getByRole('textbox');
    const editor = getNearestEditorFromDOMNode(field);
    if (!editor) throw new Error('Missing editor');
    const update = (fn: () => void) => act(() => editor.update(fn, { discrete: true, tag: SKIP_DOM_SELECTION_TAG }));
    const key = async (key: string, shiftKey = false) => {
        const event = new KeyboardEvent('keydown', {key, shiftKey, cancelable: true});
        await act(async () => {
            editor.update(() => { editor.dispatchCommand(KEY_DOWN_COMMAND, event); }, { discrete: true, tag: SKIP_DOM_SELECTION_TAG });
        });
        return event.defaultPrevented;
    };
    return { field, changed, update, key };
}

it.each([
    ['js', 'const answer = 1;', 'const'],
    ['ts', 'const answer: number = 1;', 'const'],
    ['python', 'def example():', 'def'],
    ['json', '{"answer": 1}', '"answer"'],
])('highlights %s without rewriting the source or document-wide auto-highlighting', (language, code, keyword) => {
    const { field, changed } = open('```' + language + '\n' + code + '\n```');
    expect(field.querySelector('.lexical-code')).toHaveStyle({whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', tabSize: '2'});
    expect(window.Prism.manual).toBe(true);
    expect(field.querySelector('.lexical-code .text-primary-emphasis')?.textContent).toBe(keyword);
    expect(field.textContent).toBe(code);
    expect(changed).not.toHaveBeenCalled();
});

it.each(['', 'js'])('indents and outdents %s fences and releases keyboard focus with Escape Tab', async language => {
    const { changed, update, key } = open('```' + language + '\nlet a;\nlet b;\n```');
    update(() => {
        const text = $getRoot().getAllTextNodes();
        const range = text[0].selectStart();
        const end = text[text.length - 1];
        range.focus.set(end.getKey(), end.getTextContentSize(), 'text');
    });
    expect(await key('Tab')).toBe(true);
    expect(changed.mock.lastCall?.[0]).toContain('```' + language + '\n\tlet a;\n\tlet b;');
    expect(await key('Tab', true)).toBe(true);
    expect(changed.mock.lastCall?.[0]).toContain('```' + language + '\nlet a;\nlet b;');
    await key('Escape');
    await key('Shift');
    expect(await key('Tab', true)).toBe(false);
});

it('allows ordinary Tab navigation without a range, in prose and inside unsupported fences', async () => {
    const { update, key, changed } = open('Text\n\n```toml\na = 1\nb = 2\n```');
    update(() => $setSelection(null));
    expect(await key('Tab')).toBe(false);
    update(() => { $getRoot().getAllTextNodes()[0].select(); });
    expect(await key('Tab')).toBe(false);
    update(() => { $getRoot().getAllTextNodes().at(-1)?.select(); });
    expect(await key('Tab')).toBe(false);
    expect(changed).not.toHaveBeenCalled();
});

it('keeps tokens intact and removes existing space indentation at a collapsed caret', async () => {
    const { update, changed, key } = open('```js\n  const count = 0;\n```');
    update(() => { $getRoot().getAllTextNodes()[1].select(2, 2); });
    expect(await key('Tab', true)).toBe(true);
    expect(changed.mock.lastCall?.[0]).toContain('\nconst count');
    expect(await key('Tab')).toBe(true);
    expect(changed.mock.lastCall?.[0]).toContain('\n\tconst count');
});
