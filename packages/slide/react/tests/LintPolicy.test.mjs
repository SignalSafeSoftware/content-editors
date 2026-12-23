// @vitest-environment node
import { expect, it } from 'vitest';
import { checkEditorRules, lintFixtures } from '../../../../tests/editor-lint-fixtures.mjs';
import config from '../oxlint.config.ts';

it('checks Slide authoring, exports, hooks and each owned Node tooling directory', () => {
    const codes = lintFixtures(process.cwd(), config, {
        'showcase/tooling/invalid.mjs': 'missingToolingName();',
        'showcase/tooling/valid.mjs': 'console.log(process.cwd());',
        'tests/package/invalid.mjs': 'missingToolingName();',
        'tests/package/valid.mjs': 'console.log(process.cwd());',
    });
    checkEditorRules(expect, codes);
    for (const directory of ['showcase/tooling', 'tests/package']) {
        expect(codes(directory + '/valid.mjs')).toEqual([]);
        expect(codes(directory + '/invalid.mjs')).toContain('eslint(no-undef)');
    }
});
