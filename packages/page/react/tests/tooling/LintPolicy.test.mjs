// @vitest-environment node
import { ESLint } from 'eslint';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import configuration from '../../eslint.config.mjs';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: configuration });

it('rejects forwarding exports at the authored TypeScript boundary', async () => {
    const [result] = await eslint.lintText("export { value } from './owner';", { filePath: 'src/lint-policy-fixture.ts' });
    expect(result.messages.map(message => message.ruleId)).toContain('no-restricted-syntax');
});

it('enforces native accessibility and TypeScript rules while allowing Node build globals', async () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'content-lint-policy-'));
    try {
        const filename = path.join(directory, 'fixture.tsx');
        writeFileSync(filename, 'export const picture = <img src="photo.png" />; export const weak: any = 1; const unused = 2;');
        const hooks = path.join(directory, 'hooks.tsx');
        const toolFile = path.join(directory, 'tool.mjs');
        writeFileSync(hooks, "import {useState} from 'react'; export function Component({enabled}: {enabled: boolean}) { if (enabled) useState(0); return null; }");
        writeFileSync(toolFile, 'debugger; export function run(_unused) { return 1; }');
        const invalid = spawnSync(process.execPath, [
            fileURLToPath(new URL('../../node_modules/oxlint/bin/oxlint', import.meta.url)),
            '-c', fileURLToPath(new URL('../../.oxlintrc.json', import.meta.url)),
            '--format=json', filename, hooks, toolFile,
        ], { encoding: 'utf8' });
        expect(invalid.status).toBe(1);
        const { diagnostics } = JSON.parse(invalid.stdout);
        const codesFor = file => diagnostics
            .filter(message => path.basename(message.filename) === path.basename(file))
            .map(message => message.code);
        expect(codesFor(hooks)).toContain('react-hooks(rules-of-hooks)');
        expect(codesFor(toolFile)).toEqual(expect.arrayContaining(['eslint(no-debugger)', 'eslint(no-unused-vars)']));
        expect(codesFor(filename)).toEqual(expect.arrayContaining([
            'jsx-a11y(alt-text)', 'typescript(no-explicit-any)', 'eslint(no-unused-vars)',
        ]));
        writeFileSync(filename, 'export interface Picture { caption: string } export const picture = <img alt="A caption" src="photo.png" />;');
        const valid = spawnSync(process.execPath, [
            fileURLToPath(new URL('../../node_modules/oxlint/bin/oxlint', import.meta.url)),
            '-c', fileURLToPath(new URL('../../.oxlintrc.json', import.meta.url)), filename,
        ], { encoding: 'utf8' });
        expect(valid.status).toBe(0);
    } finally { rmSync(directory, { recursive: true, force: true }); }
    const [tool] = await eslint.lintText('console.log(process.cwd());', { filePath: 'scripts/lint-policy-fixture.mjs' });
    expect(tool.messages).toEqual([]);
});

it('keeps the official compiler check for cascading updates', async () => {
    const [invalid] = await eslint.lintText("import {useState, useEffect} from 'react'; export function Component({title}: {title: string}) { const [, setTitle] = useState(''); useEffect(() => { setTitle(title); }, [title]); return null; }", { filePath: 'src/lint-effects-fixture.tsx' });
    expect(invalid.messages.map(message => message.ruleId)).toContain('react-hooks/set-state-in-effect');
});

it('keeps generated contracts and retained vendor assets under their existing owners', async () => {
    expect(await eslint.isPathIgnored('src/contracts/types.gen.ts')).toBe(true);
    expect(await eslint.isPathIgnored('assets/public/jsoneditor/jsoneditor-minimalist.min.js')).toBe(true);
    expect(await eslint.isPathIgnored('src/editor/chrome/EditorTabs.tsx')).toBe(false);
});
