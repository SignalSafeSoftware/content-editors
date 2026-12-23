import { lintCompiler } from './compiler-settings.mjs';
import globals from 'globals';
import base from '../oxlint.base.json' with { type: 'json' };
import { fileURLToPath } from 'node:url';

function environment(group) {
    return Object.fromEntries(Object.entries(group).map(([name, writable]) =>
        [name, writable ? 'writable' : 'readonly']));
}

export function editorConfig(ignorePatterns, tools) {
    return {
        ...base,
        ignorePatterns,
        env: { browser: false, node: false },
        jsPlugins: [fileURLToPath(import.meta.url)],
        overrides: [
            ...base.overrides,
            {
                files: tools,
                globals: environment(globals.node),
                rules: { 'no-undef': 'error', 'no-global-assign': 'error' },
            },
            {
                files: ['**/*.{ts,tsx}'],
                globals: environment(globals.browser),
                rules: {
                    'no-global-assign': 'error',
                    'react/set-state-in-effect': 'error',
                    'editor/direct-exports': 'error',
                    'editor/compiler-settings': 'error',
                },
            },
        ],
    };
}

export default {
    meta: { name: 'editor' },
    rules: {
        'compiler-settings': {
            meta: {
                schema: [{
                    type: 'object',
                    additionalProperties: false,
                    properties: {
                        target: { enum: ['17', '18', '19'] },
                        dynamicGating: {
                            type: 'object',
                            additionalProperties: false,
                            required: ['source'],
                            properties: { source: { type: 'string', minLength: 1 } },
                        },
                    },
                }],
            },
            create(context) {
                return {
                    Program(node) {
                        const diagnostics = lintCompiler(context.sourceCode.text, context.filename, context.options[0]);
                        for (const { rule, message, loc } of diagnostics) {
                            context.report({ node, loc, message: rule + ': ' + message });
                        }
                    },
                };
            },
        },
        'direct-exports': {
            create(context) {
                const reject = node => context.report({ node, message: 'Import directly from the owning module. Do not add forwarding exports.' });
                return {
                    ExportAllDeclaration: reject,
                    ExportNamedDeclaration(node) {
                        if (node.source) reject(node);
                    },
                };
            },
        },
    },
};
