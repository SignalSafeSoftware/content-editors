import { CodeIndentExtension, $isCodeNode } from '@lexical/code';
import { CodePrismExtension, isCodeLanguageLoaded, PrismTokenizer } from '@lexical/code-prism';
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_HIGH, configExtension, defineExtension, INDENT_CONTENT_COMMAND, KEY_DOWN_COMMAND } from 'lexical';
import 'prismjs/components/prism-json.js';

// Prism schedules document-wide highlighting on load. Only Lexical owns these nodes.
if (typeof window !== 'undefined') window.Prism.manual ??= true;

export const codeHighlight = {
    keyword: 'text-primary-emphasis fw-bold', boolean: 'text-primary-emphasis',
    function: 'text-info-emphasis', number: 'text-info-emphasis',
    string: 'text-success-emphasis', property: 'text-primary-emphasis',
    comment: 'fst-italic', builtin: 'text-danger-emphasis',
};

export const codeExtensions = [
    configExtension(CodeIndentExtension, {tabSize: 2}),
    configExtension(CodePrismExtension, {tokenizer: {...PrismTokenizer, defaultLanguage: null}}),
    defineExtension({
        name: 'ContentEditor/CodeNavigation',
        register(editor) {
            // Match CodeMirror's Escape then Tab exit, including reverse tabbing.
            let escaped = false;
            return editor.registerCommand(KEY_DOWN_COMMAND, event => {
                if (event.key === 'Shift') return false;
                const exit = escaped;
                escaped = event.key === 'Escape';
                if (event.key !== 'Tab') return false;
                const selection = $getSelection();
                if (!$isRangeSelection(selection)) return false;
                const block = selection.anchor.getNode().getTopLevelElement();
                if (!$isCodeNode(block)) return false;
                const language = block.getLanguage();
                // Lexical's multi-line indent requires highlighted tokens or a plain fence.
                // Let the browser handle Tab for unrecognized languages.
                if (exit || (language && !isCodeLanguageLoaded(language))) return true;
                if (event.shiftKey) return false;
                // CodeMirror indents the line even if the caret is inside a word.
                event.preventDefault();
                editor.dispatchCommand(INDENT_CONTENT_COMMAND, undefined);
                return true;
            }, COMMAND_PRIORITY_HIGH);
        },
    }),
] as const;
