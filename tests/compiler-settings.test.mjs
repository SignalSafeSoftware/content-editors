import assert from 'node:assert/strict';
import test from 'node:test';
import { lintCompiler } from '../scripts/compiler-settings.mjs';

const component = (directives) => `export function Panel() {
    ${directives}
    return <p />;
}`;

test('React validates compiler targets without inheriting application Babel settings', () => {
    const text = component('');
    assert.deepEqual(lintCompiler(text, 'Panel.tsx'), []);
    assert.deepEqual(lintCompiler(text, 'Panel.tsx', { target: '18' }), []);
    assert.throws(() => lintCompiler(text, 'Panel.tsx', { target: '20' }), /Not a valid target/);
});

test('dynamic gating checks malformed and duplicate directives at their source', () => {
    const check = (directives) => lintCompiler(component(directives), 'Panel.tsx', { dynamicGating: { source: './flags' } });
    assert.deepEqual(check('"use memo if(enabled)";'), []);
    for (const directives of ['"use memo if(not-a-flag)";', '"use memo if(a)"; "use memo if(b)";']) {
        const findings = check(directives);
        assert.equal(findings.length, 1);
        assert.equal(findings[0].rule, 'gating');
        assert.match(findings[0].message, /gating/i);
        assert.equal(findings[0].loc.start.line, 2);
    }
});
