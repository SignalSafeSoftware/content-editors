import { $isLinkNode } from '@lexical/link';
import { $isListNode } from '@lexical/list';
import { $convertFromMarkdownString, $convertToMarkdownString, registerMarkdownShortcuts } from '@lexical/markdown';
import { $isTableCellNode, $isTableNode, $isTableRowNode } from '@lexical/table';
import { $createParagraphNode, $createTextNode, $getRoot, createEditor, KEY_ENTER_COMMAND } from 'lexical';
import { expect, it } from 'vitest';
import { metadataTransformers, nodes, transformers } from '../../../src/rich-text/lexicalMarkdown';

function convert(source: string, active = transformers) {
    const editor = createEditor({ nodes, onError: error => { throw error; } });
    editor.update(() => $convertFromMarkdownString(source, active), { discrete: true });
    return editor.getEditorState().read(() => {
        const root = $getRoot();
        const table = root.getChildren().find($isTableNode);
        return {
            markdown: $convertToMarkdownString(active),
            types: root.getChildren().map(node => $isListNode(node) ? node.getListType() : node.getType()),
            cells: table?.getChildren().filter($isTableRowNode).map(row =>
                row.getChildren().filter($isTableCellNode).map(cell => [cell.getTextContent(), cell.hasHeader()])),
            text: root.getAllTextNodes().map(node => ({
                value: node.getTextContent(),
                bold: node.hasFormat('bold'),
                underline: node.hasFormat('underline'),
                link: $isLinkNode(node.getParent()),
            })),
        };
    });
}

it('round-trips real header and data cells with alignment, escaped pipes, links, empty values and formatting', () => {
    const result = convert('A | B | C | D\n:--|:-:|--:|---\n**a** | b\\|c | [x](/x) | |\n\nAfter');
    expect(result.types).toEqual(['table', 'paragraph']);
    expect(result.cells).toEqual([
        [['A', true], ['B', true], ['C', true], ['D', true]],
        [['a', false], ['b|c', false], ['x', false], ['', false]],
    ]);
    expect(result.markdown).toContain('| :--- | :---: | ---: | --- |');
    expect(result.text).toContainEqual(expect.objectContaining({ value: 'x', link: true }));
    expect(result.text).toContainEqual(expect.objectContaining({ value: 'a', bold: true }));
    expect(convert(result.markdown)).toEqual(result);
});

it('preserves invalid or ragged tables as text, including the extra values', () => {
    for (const source of ['a | b\n--- | ---\nx | y | z', 'a | b\n--- | --- | ---', 'a | b\nnot a divider']) {
        const result = convert(source);
        expect(result.cells).toBeUndefined();
        expect(result.markdown).toBe(source);
    }
});

it('round-trips underlined content, thematic breaks and fenced code without executing embedded markup', () => {
    const source = '**<u>abc</u>**\n\n* * *\n\n```js\n<u>literal</u>\n```';
    const result = convert(source);
    expect(result.types).toEqual(['paragraph', 'horizontalrule', 'code']);
    expect(result.text).toContainEqual(expect.objectContaining({ value: 'abc', bold: true, underline: true }));
    expect(result.markdown).toContain('---');
    expect(convert(result.markdown)).toEqual(result);
});

it('leaves unsafe links and HTML inert, including in a table', () => {
    const source = '[unsafe](javascript:evil)\n\n| A | B |\n| --- | --- |\n| [x](/&#47;bad) | <img src=x> |';
    const result = convert(source);
    expect(result.text.every(node => !node.link)).toBe(true);
    expect(result.markdown).toBe(source);
});

it('keeps metadata heading constraints and leaves unsupported formatting literal', () => {
    const source = '# A\n\n## B\n\n### C\n\n#### D\n\n<u>plain</u> [text](/ok)';
    const result = convert(source, metadataTransformers);
    expect(result.types).toEqual(['paragraph', 'heading', 'heading', 'paragraph', 'paragraph']);
    expect(result.markdown).toBe(source);
    expect(result.text.every(node => !node.link && !node.underline)).toBe(true);
});

it('retains multi-line table content and does not interpret a literal break in inline code', () => {
    const result = convert('| A | B |\n| --- | --- |\n| a<br/>b | `<br>` |');
    expect(result.cells?.[1]).toEqual([['a\nb', false], ['<br>', false]]);
    expect(result.markdown).toContain('| a<br>b | `<br>` |');
    expect(convert(result.markdown)).toEqual(result);
});

it('imports checklists before ordinary lists so checked state can be edited', () => {
    const result = convert('- [x] Done\n- [ ] Open');
    expect(result.types).toEqual(['check']);
    expect(result.markdown).toContain('[x] Done');
    expect(convert(result.markdown)).toEqual(result);
});

it('applies the Enter shortcut only to complete rules and preserves partial tables and trailing text', () => {
    const editor = createEditor({ nodes, onError: error => { throw error; } });
    const unregister = registerMarkdownShortcuts(editor, transformers);
    editor.update(() => {
        const root = $getRoot();
        const line = $createTextNode('|');
        const paragraph = $createParagraphNode().append(line);
        root.append(paragraph);
        line.selectEnd();
        expect(editor.dispatchCommand(KEY_ENTER_COMMAND, null)).toBe(false);
        expect(line.getTextContent()).toBe('|');
        line.setTextContent('---').selectEnd();
        const tail = $createTextNode('keep').toggleFormat('bold');
        paragraph.append(tail);
        expect(editor.dispatchCommand(KEY_ENTER_COMMAND, null)).toBe(false);
        expect(paragraph.getTextContent()).toBe('---keep');
        tail.remove();
        expect(editor.dispatchCommand(KEY_ENTER_COMMAND, null)).toBe(true);
        expect(root.getChildren().map(node => node.getType())).toEqual(['horizontalrule', 'paragraph']);
    }, { discrete: true });
    unregister();
});

it('preserves compact nested bullets, counters, task state and inline formatting on a second save', () => {
    const source = '3. Parent\n   - Child\n     - [X] **Done**\n     - [ ] [Review](/lesson)\n4. Next';
    const result = convert(source);
    expect(result.markdown).toBe('3. Parent\n    - Child\n        - [x] **Done**\n        - [ ] [Review](/lesson)\n4. Next');
    expect(result.types).toEqual(['number']);
    expect(convert(result.markdown)).toEqual(result);
    const notes = convert('- Title\n  1. **Step**\n  2. *Next*', metadataTransformers);
    expect(notes.markdown).toBe('- Title\n    1. **Step**\n    2. *Next*');
    expect(convert(notes.markdown, metadataTransformers)).toEqual(notes);
});

it('retains escaped block markers and literal links alongside links with parenthesized URLs', () => {
    const source = '\\# literal\n\\- prose\n1\\. number\n\\> note\n\\[literal](/file) and [**guide**](https://example.org/a_(b) "Read")';
    const result = convert(source);
    expect(result.markdown).toBe(source);
    expect(result.types).toEqual(['paragraph']);
    expect(result.text.filter(text => text.link).map(text => text.value)).toEqual(['guide']);
    expect(convert(result.markdown)).toEqual(result);
});

it('keeps explicit hard breaks, leading spaces, nested emphasis and quoted paragraphs together', () => {
    const source = '> Read **carefully *before* saving**  \n> and confirm\n\n  Indented\\\nnext line';
    const result = convert(source);
    expect(result.types).toEqual(['quote', 'paragraph']);
    expect(result.markdown).toBe(source);
    expect(convert(result.markdown)).toEqual(result);
});

it('retains content when list-shaped lines represent different structures', () => {
    const continuation = '- Title\n  2. **Step one**\n  3. Step two';
    expect(convert(continuation).markdown).toBe(continuation);
    expect(convert(continuation).types).toEqual(['bullet']);
    for (const source of ['    - prose', '- Parent\n  - [x] Done\n  - ordinary', ' *   staged\n    * continuation', '- First\n  * * *']) {
        const result = convert(source);
        for (const word of source.match(/[A-Za-z]{2,}/g) ?? []) expect(result.markdown).toContain(word);
    }
});

it('distinguishes a Setext heading from a separated rule and preserves indented quotations', () => {
    const result = convert('**Heading**\n---\n\n---\n\n > quote\n > body');
    expect(result.types).toEqual(['heading', 'horizontalrule', 'quote']);
    expect(result.markdown).toBe('## **Heading**\n\n---\n\n> quote\n> body');
    expect(convert(result.markdown)).toEqual(result);
});

it('does not absorb adjacent links or unmatched openers into nested labels and destinations', () => {
    const source = 'Incomplete [label [Nested [label]](https://example.org/x_(y)?ok[]=yes "Title") [IPv6](https://[2001:db8::1]/docs)';
    const result = convert(source);
    expect(result.markdown).toBe(source);
    expect(result.text.filter(text => text.link).map(text => text.value)).toEqual(['Nested [label]', 'IPv6']);
    expect(convert(result.markdown)).toEqual(result);
});

it('recognizes rules only when all markers are the same', () => {
    expect(convert('* * *\n\n_ _ _\n\n- - -\n\n*-*').types)
        .toEqual(['horizontalrule', 'horizontalrule', 'horizontalrule', 'paragraph']);
});
