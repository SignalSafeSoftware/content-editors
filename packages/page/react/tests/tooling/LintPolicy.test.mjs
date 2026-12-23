// @vitest-environment node
import { expect, it } from 'vitest';
import { checkEditorRules, lintFixtures } from '../../../../../tests/editor-lint-fixtures.mjs';
import config from '../../oxlint.config.ts';

it('checks Page authoring, exports, hooks and Node globals while preserving vendor boundaries', () => {
    const vendor = 'assets/public/jsoneditor/jsoneditor-minimalist.min.js';
    const codes = lintFixtures(process.cwd(), config, {
        [vendor]: 'debugger;',
        'src/editor/chrome/EditorTabs.tsx': 'debugger;',
        'showcase/tool.mjs': 'missingToolingName();',
    });
    checkEditorRules(expect, codes);
    expect(codes(vendor)).toEqual([]);
    expect(codes('src/editor/chrome/EditorTabs.tsx')).toContain('eslint(no-debugger)');
    expect(codes('showcase/tool.mjs')).toContain('eslint(no-undef)');
});
