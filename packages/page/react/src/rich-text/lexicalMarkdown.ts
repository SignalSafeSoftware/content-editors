import { $createHorizontalRuleNode, $isHorizontalRuleNode, HorizontalRuleNode } from '@lexical/extension';
import { $createListItemNode, $isListNode, type ListNode } from '@lexical/list';
import {
    $convertToMarkdownString, $generateNodesFromMarkdownString, CHECK_LIST, HEADING, LINK, QUOTE, TEXT_FORMAT_TRANSFORMERS, TRANSFORMERS,
    type ElementTransformer, type MultilineElementTransformer, type TextMatchTransformer, type Transformer,
} from '@lexical/markdown';
import { $createHeadingNode } from '@lexical/rich-text';
import {
    $createTableCellNode, $createTableNode, $createTableRowNode, $isTableCellNode, $isTableNode, $isTableRowNode,
    TableCellHeaderStates, TableCellNode, TableNode, TableRowNode,
} from '@lexical/table';
import { $createLineBreakNode, $createParagraphNode, $createTextNode, $isElementNode, $isParagraphNode, $isTextNode, type Klass, type LexicalNode } from 'lexical';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmTableFromMarkdown } from 'mdast-util-gfm-table';
import { gfmTable } from 'micromark-extension-gfm-table';
import { validContentUrl } from './inlineMarkup';

// Retain Lexical's label and title handling. Accept balanced parentheses in
// destinations, and do not turn escaped prose into a clickable link.
// Each token has a distinct opener and cannot consume the next link.
// Keep captures in the order required by LINK.replace.
const label = /(?<!\\)\[((?:[^[\]\n]|\[[^[\]\n]*\])+)\]\(/;
const target = /((?:[^()\s[\]]|\([^()\s]*\)|\[[^[\]\s]*\](?!\())+)/;
const title = /(?:\s"((?:[^"\\]|\\.)*)"\s*)?\)/;
const destination = new RegExp(label.source + target.source + title.source);
const literalLink = new RegExp(destination.source, 'g');
const safeLink = (url: string) => validContentUrl(url, true) && !url.includes('&#');
const link: TextMatchTransformer = {
    ...LINK,
    importRegExp: destination,
    regExp: new RegExp(destination.source + '$'),
    export(node, children, format) {
        if ($isTextNode(node) && !node.hasFormat('code') && destination.test(node.getTextContent())) {
            return format(node, node.getTextContent()).replace(literalLink, (text, _, url) =>
                safeLink(url) ? '\\' + text : text);
        }
        return LINK.export!(node, children, format);
    },
    replace(node, match) {
        if (safeLink(match[2])) return LINK.replace?.(node, match);
        // Leave rejected links literal, including entities that Lexical would otherwise decode.
        node.replace($createTextNode(node.getTextContent()).setFormat(node.getFormat()));
    },
};

const underline: TextMatchTransformer = {
    type: 'text-match',
    dependencies: [],
    importRegExp: /<u>([^<\n]+)<\/u>/,
    regExp: /<u>([^<\n]+)<\/u>$/,
    trigger: '>',
    replace: (node, match) => node.setTextContent(match[1]).toggleFormat('underline'),
    export: (node, _, format) => $isTextNode(node) && node.hasFormat('underline')
        ? format(node, '<u>' + node.getTextContent() + '</u>') : null,
};

const rule: ElementTransformer = {
    type: 'element',
    dependencies: [HorizontalRuleNode],
    regExp: /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/,
    triggerOnEnter: true,
    replace(parent, children, match, importing) {
        // An uninterrupted dash line under prose means a Setext heading.
        const previous = parent.getPreviousSibling();
        if (importing && /^-+$/.test(match[0].trim()) && $isParagraphNode(previous) && previous.getTextContentSize()) {
            previous.replace($createHeadingNode('h2').append(...previous.getChildren()));
            parent.remove();
        } else if (importing) parent.replace($createHorizontalRuleNode());
        else if (!children.length) {
            parent.insertBefore($createHorizontalRuleNode());
            parent.selectStart();
        } else return false;
    },
    export: node => $isHorizontalRuleNode(node) ? '---' : null,
};

const cellBreak: TextMatchTransformer = {
    type: 'text-match',
    dependencies: [],
    importRegExp: /<br\s*\/?>/i,
    regExp: /<br\s*\/?>$/i,
    replace(node) { node.replace($createLineBreakNode()); },
};
const inline = [...TEXT_FORMAT_TRANSFORMERS, underline, link, cellBreak];
const dividers = { center: ':---:', left: ':---', right: '---:' };

// Typing a prefix cannot establish a complete multi-line list or table.
const importOnly = () => false;
const table: MultilineElementTransformer = {
    type: 'multiline-element',
    dependencies: [TableNode, TableRowNode, TableCellNode],
    regExpStart: /\|/,
    replace: importOnly,
    handleImportAfterStartMatch({ lines, startLineIndex: start, rootNode }) {
        const divider = lines[start + 1];
        if (!divider?.includes('|') || !/^[\s:|-]+$/.test(divider)) return null;
        let end = start + 2;
        while (lines[end]?.includes('|')) end++;
        const source = lines.slice(start, end).join('\n');
        const [parsed] = fromMarkdown(source, {
            extensions: [gfmTable()], mdastExtensions: [gfmTableFromMarkdown()],
        }).children;
        if (parsed?.type !== 'table' || !parsed.position) return null;
        const width = parsed.children[0].children.length;
        // Do not discard extra cells or invent missing ones in malformed input.
        if (parsed.children.some(row => row.children.length !== width)) return null;
        const result = $createTableNode();
        parsed.children.forEach((row, i) => {
            const tr = $createTableRowNode();
            row.children.forEach((cell, j) => {
                const first = cell.children.at(0)?.position;
                const last = cell.children.at(-1)?.position;
                const value = first && last ? source.slice(first.start.offset, last.end.offset).replaceAll(String.raw`\|`, '|') : '';
                const td = $createTableCellNode(i ? TableCellHeaderStates.NO_STATUS : TableCellHeaderStates.ROW);
                const [content] = value ? $generateNodesFromMarkdownString(value, inline) : [];
                const paragraph = $isElementNode(content) ? content : $createParagraphNode();
                tr.append(td.append(paragraph.setFormat(parsed.align?.[j] ?? '')));
            });
            result.append(tr);
        });
        rootNode.append(result);
        return [true, start + parsed.position.end.line - 1];
    },
    export(node) {
        if (!$isTableNode(node)) return null;
        const rows = node.getChildren().filter($isTableRowNode).map(row => row.getChildren().filter($isTableCellNode));
        const markdown = rows.map(cells => cells.map(cell =>
            $convertToMarkdownString(inline, cell, true).replaceAll('|', String.raw`\|`).replaceAll('\n', '<br>')));
        markdown.splice(1, 0, rows[0].map(cell => {
            const paragraph = cell.getFirstChild();
            const align = $isElementNode(paragraph) && paragraph.getFormatType();
            return align === 'center' || align === 'left' || align === 'right' ? dividers[align] : '---';
        }));
        return markdown.map(row => '| ' + row.join(' | ') + ' |').join('\n');
    },
};

// A compact Markdown list can indent children by the parent marker width
// (two spaces for bullets, three for numbers). Lexical expects four and
// otherwise flattens children, especially when their marker type changes.
const marker = /^\s*(?:[-+*]|\d+\.)\s/;
function lists(rules: Transformer[]): MultilineElementTransformer {
    return {
        type: 'multiline-element',
        dependencies: CHECK_LIST.dependencies,
        regExpStart: marker,
        replace: importOnly,
        handleImportAfterStartMatch({ lines, startLineIndex: start, rootNode }) {
            if (start && marker.test(lines[start - 1])) return null;
            let end = start + 1;
            while (end < lines.length && marker.test(lines[end])) end++;
            const source = lines.slice(start, end);
            if (!source.some(line => /^\s/.test(line))) return null;
            const [tree] = fromMarkdown(source.join('\n')).children;
            if (tree?.type !== 'list') return null;

            function build(list: Extract<typeof tree, {type: 'list'}>) {
                let result: ListNode | null = null;
                for (const item of list.children) {
                    const first = item.position!.start.line - 1;
                    const sublists = item.children.filter(child => child.type === 'list');
                    const after = sublists.length ? sublists[0].position!.start.line - 1 : item.position!.end.line;
                    // Keep marker-like continuations inside the paragraph, e.g. a
                    // numbered line starting at 2 cannot interrupt a bullet.
                    const lines = source.slice(first + 1, after).map(value =>
                        value.replace(/^(\s*\d*)([.+*-])(?=\s)/, String.raw`$1\$2`));
                    const [row] = $generateNodesFromMarkdownString([source[first].trimStart(), ...lines].join('\n'), rules);
                    if (!$isListNode(row) || (result && row.getListType() !== result.getListType())) return null;
                    if (result) result.append(...row.getChildren());
                    else result = row;
                    for (const child of sublists) {
                        const nested = build(child);
                        if (!nested) return null;
                        result.append($createListItemNode().append(nested));
                    }
                }
                return result;
            }
            const nested = build(tree);
            if (!nested) return null;
            rootNode.append(nested);
            return [true, start + tree.position!.end.line - 1];
        },
    };
}

const checklist: ElementTransformer = {
    ...CHECK_LIST,
    replace(parent, children, match, importing) {
        if (match[3] === 'X') match[3] = 'x';
        return CHECK_LIST.replace(parent, children, match, importing);
    },
};

const heading: ElementTransformer = {
    ...HEADING,
    export(node, children) {
        if (!$isParagraphNode(node)) return HEADING.export(node, children);
        // Keep literal block markers inert across saves.
        return children(node)
            .replace(/^( {0,3})(#(?=#{0,5}\s)|>|[-+](?=\s)|-(?=-{2,}$))/gm, String.raw`$1\$2`)
            .replace(/^( {0,3}\d+)([.)])(?=\s)/gm, String.raw`$1\$2`);
    },
};

const quote: ElementTransformer = { ...QUOTE, regExp: /^ {0,3}>\s?/ };
const full: Transformer[] = [rule, checklist, ...TRANSFORMERS.map(t => {
    if (t === LINK) return link;
    if (t === QUOTE) return quote;
    return t === HEADING ? heading : t;
}), underline, table];
export const transformers: Transformer[] = [lists(full), ...full];
const metadata: Transformer[] = TRANSFORMERS
    .filter(t => t.type === 'element' || (t.type === 'text-format' && t.format.every(f => f === 'bold' || f === 'italic')))
    .map(t => t === HEADING ? { ...HEADING, regExp: /^(#{2,3})\s/ } : t);
export const metadataTransformers: Transformer[] = [lists(metadata), ...metadata];
export const nodes: Klass<LexicalNode>[] = [...new Set(transformers.flatMap(t => 'dependencies' in t ? t.dependencies : []))];
