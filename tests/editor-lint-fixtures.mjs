import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

export function lintFixtures(root, config, extraFiles) {
    const cwd = mkdtempSync(join(tmpdir(), 'editor-lint-'));
    const files = {
        'src/forward.ts': "export { value } from './owner';",
        'src/types.ts': "export type { Value } from './owner';",
        'src/wildcard.ts': "export * from './owner';",
        'src/namespace.ts': "export * as owner from './owner';",
        'src/owner.ts': 'export interface Value { title: string } const value = { title: "Editor" }; export { value };',
        'src/fixture.tsx': 'export const picture = <img src="photo.png" />; export const weak: any = 1; const unused = 2;',
        'src/hooks.tsx': "import {useState} from 'react'; export function Component({enabled}: {enabled: boolean}) { if (enabled) useState(0); return null; }",
        'src/effect.tsx': "import {useState, useEffect} from 'react'; export function Component({title}: {title: string}) { const [, setTitle] = useState(''); useEffect(() => { setTitle(title); }, [title]); return null; }",
        'src/global.ts': 'AudioSession = null;',
        'scripts/tool.mjs': 'debugger; export function run(_unused) { return 1; }',
        'scripts/valid.mjs': 'console.log(process.cwd());',
        'scripts/invalid.mjs': 'missingToolingName();',
        'src/contracts/types.gen.ts': 'debugger;',
        ...extraFiles,
    };
    try {
        for (const [name, source] of Object.entries(files)) {
            const target = join(cwd, name);
            mkdirSync(dirname(target), { recursive: true });
            writeFileSync(target, source);
        }
        writeFileSync(join(cwd, '.oxlintrc.json'), JSON.stringify(config));
        const result = spawnSync(process.execPath, [
            join(root, 'node_modules/oxlint/bin/oxlint'), '--format=json',
            '--deny-warnings', '--report-unused-disable-directives', '.',
        ], { cwd, encoding: 'utf8' });
        if (result.stderr || result.status !== 1) throw new Error(result.stderr || result.stdout);
        const { diagnostics } = JSON.parse(result.stdout);
        return name => diagnostics.filter(item => item.filename === name).map(item => item.code);
    } finally {
        rmSync(cwd, { recursive: true, force: true });
    }
}

export function checkEditorRules(expect, codes) {
    for (const name of ['forward', 'types', 'wildcard', 'namespace']) {
        expect(codes('src/' + name + '.ts')).toContain('editor(direct-exports)');
    }
    expect(codes('src/owner.ts')).toEqual([]);
    expect(codes('src/hooks.tsx')).toContain('react-hooks(rules-of-hooks)');
    expect(codes('src/effect.tsx')).toContain('react(set-state-in-effect)');
    expect(codes('src/global.ts')).toContain('eslint(no-global-assign)');
    expect(codes('src/fixture.tsx')).toEqual(expect.arrayContaining([
        'jsx-a11y(alt-text)', 'typescript(no-explicit-any)', 'eslint(no-unused-vars)',
    ]));
    expect(codes('scripts/tool.mjs')).toEqual(expect.arrayContaining(['eslint(no-debugger)', 'eslint(no-unused-vars)']));
    expect(codes('scripts/valid.mjs')).toEqual([]);
    expect(codes('scripts/invalid.mjs')).toContain('eslint(no-undef)');
    expect(codes('src/contracts/types.gen.ts')).toEqual([]);
}
