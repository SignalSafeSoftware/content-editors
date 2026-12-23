import assert from 'node:assert/strict';
import { transformSync } from '@babel/core';
import compiler from 'babel-plugin-react-compiler';

// Oxlint owns the effect checks. React's compiler validates its own options and gating directives.
export function lintCompiler(text, filename, options = {}) {
    const diagnostics = [];
    const logger = {
        logEvent(_, event) {
            assert.notEqual(event.kind, 'PipelineError', event.data);
            if (event.kind !== 'CompileError') return;
            const { detail } = event;
            if (detail.category === 'Config' || detail.category === 'Gating') {
                diagnostics.push({ rule: detail.category.toLowerCase(), message: detail.reason, loc: detail.primaryLocation() });
            }
        },
    };
    transformSync(text, {
        filename, configFile: false, babelrc: false, code: false,
        parserOpts: { plugins: ['typescript', 'jsx'] },
        plugins: [[compiler.default, { ...options, noEmit: true, logger }]],
    });
    return diagnostics;
}
