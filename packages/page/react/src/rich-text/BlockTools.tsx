import { $isCodeNode } from '@lexical/code';
import {
    $deleteTableColumnAtSelection, $deleteTableRowAtSelection, $getTableCellNodeFromLexicalNode,
    $insertTableColumnAtSelection, $insertTableRowAtSelection,
} from '@lexical/table';
import type { LexicalNode, RangeSelection } from 'lexical';

const languages = new Map([
    ['', 'Plain text'], ['js', 'JavaScript'], ['ts', 'TypeScript'], ['json', 'JSON'], ['python', 'Python'],
]);

export function $blockDetails(anchor: LexicalNode) {
    const block = anchor.getTopLevelElement();
    return {
        language: $isCodeNode(block) ? block.getLanguage() ?? '' : undefined,
        inTable: Boolean($getTableCellNodeFromLexicalNode(anchor)),
    };
}

export function BlockTools({ language, inTable, apply }: Readonly<ReturnType<typeof $blockDetails> & {
    apply: (action: (selection: RangeSelection) => void) => void;
}>) {
    if (language !== undefined) {
        return <label className="d-flex align-items-center gap-2 p-1">
            <span>Language</span>
            <select className="form-select form-select-sm" value={language} onChange={event => {
                const value = event.currentTarget.value;
                apply(selection => {
                    const block = selection.anchor.getNode().getTopLevelElement();
                    if ($isCodeNode(block)) block.setLanguage(value);
                });
            }}>
                {!languages.has(language) && <option value={language}>{language}</option>}
                {Array.from(languages, ([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
        </label>;
    }
    if (!inTable) return null;
    return <fieldset aria-label="Table editing" className="d-flex flex-wrap gap-1">
        {([
            ['Add row', () => $insertTableRowAtSelection(true)],
            ['Add column', () => $insertTableColumnAtSelection(true)],
            ['Delete row', $deleteTableRowAtSelection],
            ['Delete column', $deleteTableColumnAtSelection],
        ] as const).map(([name, run]) =>
            <button type="button" className="btn btn-sm btn-outline-secondary" key={name}
                onMouseDown={event => event.preventDefault()} onClick={() => apply(() => run())}>{name}</button>)}
    </fieldset>;
}
