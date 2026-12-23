import assert from 'node:assert/strict';
import test from 'node:test';
import { lintFixtures } from './editor-lint-fixtures.mjs';
import plugin, { editorConfig } from '../scripts/editor-lint.mjs';

test('use explicit browser and Node globals without sharing execution environments', () => {
    const config = editorConfig([], ['scripts/**/*.mjs']);
    const [tools, browser] = config.overrides.slice(-2);
    assert.equal(tools.globals.process, 'readonly');
    assert.equal(tools.globals.document, undefined);
    assert.equal(browser.globals.AudioSession, 'readonly');
    assert.equal(browser.globals.process, undefined);
    assert.equal(browser.rules['editor/compiler-settings'], 'error');
});

test('require direct ownership for type, named, namespace and wildcard exports', () => {
    const reported = [];
    const rule = plugin.rules['direct-exports'].create({ report: ({ node }) => reported.push(node) });
    const named = { source: { value: './other' } };
    const all = { source: { value: './index' } };
    rule.ExportNamedDeclaration({ source: null });
    rule.ExportNamedDeclaration(named);
    rule.ExportAllDeclaration(all);
    assert.deepEqual(reported, [named, all]);
});

test('surface invalid compiler gates at the compiler location', () => {
    const errors = [];
    const rule = plugin.rules['compiler-settings'].create({
        sourceCode: { text: 'export function Panel() {\n"use memo if(bad-name)"; return <p />; }' },
        filename: 'Panel.tsx',
        options: [{ dynamicGating: { source: './flags' } }],
        report: diagnostic => errors.push(diagnostic),
    });
    rule.Program({ type: 'Program' });
    assert.equal(errors.length, 1);
    assert.match(errors[0].message, /gating/i);
    assert.equal(errors[0].loc.start.line, 2);
});

test('Oxlint accepts compiler settings and reports malformed gates through the CLI', () => {
    const config = editorConfig([], ['scripts/**/*.mjs']);
    config.overrides.at(-1).rules['editor/compiler-settings'] = ['error', { dynamicGating: { source: './flags' } }];
    const codes = lintFixtures(import.meta.dirname + '/..', config, {
        'src/bad.tsx': 'export function Panel() { "use memo if(bad-name)"; return <p />; }',
        'src/good.tsx': 'export function Panel() { "use memo if(enabled)"; return <p />; }',
    });
    assert.deepEqual(codes('src/bad.tsx'), ['editor(compiler-settings)']);
    assert.deepEqual(codes('src/good.tsx'), []);
});
