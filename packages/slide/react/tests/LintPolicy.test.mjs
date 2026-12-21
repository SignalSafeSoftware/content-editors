// @vitest-environment node
import { ESLint } from 'eslint';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import configuration from '../eslint.config.mjs';

const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: configuration });

it('preserves direct-owner imports', async () => {
    const [forwarding] = await eslint.lintText("export { value } from './owner';", { filePath: 'src/lint-policy-fixture.ts' });
    expect(forwarding.messages.map(message => message.ruleId)).toContain('no-restricted-syntax');
});

it('enforces TypeScript and accessible JSX through the native syntax-aware linter', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'slide-lint-policy-'));
    try {
        const filename = path.join(directory, 'fixture.tsx');
        const configuration = fileURLToPath(new URL('../.oxlintrc.json', import.meta.url));
        const executable = fileURLToPath(new URL('../node_modules/oxlint/bin/oxlint', import.meta.url));
        writeFileSync(filename, 'export const weak: any = 1; const unused = 2; export const picture = <img src="photo.png" />;');
        const hooks = path.join(directory, 'hooks.tsx');
        const toolFile = path.join(directory, 'tool.mjs');
        writeFileSync(hooks, "import {useState} from 'react'; export function Component({enabled}: {enabled: boolean}) { if (enabled) useState(0); return null; }");
        writeFileSync(toolFile, 'debugger; export function run(_unused) { return 1; }');
        const invalid = spawnSync(process.execPath, [executable, '-c', configuration, '--format=json', filename, hooks, toolFile], { encoding: 'utf8' });
        expect(invalid.status).toBe(1);
        const { diagnostics } = JSON.parse(invalid.stdout);
        const codesFor = file => diagnostics
            .filter(message => path.basename(message.filename) === path.basename(file))
            .map(message => message.code);
        expect(codesFor(hooks)).toContain('react-hooks(rules-of-hooks)');
        expect(codesFor(toolFile)).toEqual(expect.arrayContaining(['eslint(no-debugger)', 'eslint(no-unused-vars)']));
        expect(codesFor(filename)).toEqual(expect.arrayContaining([
            'typescript(no-explicit-any)', 'eslint(no-unused-vars)', 'jsx-a11y(alt-text)',
        ]));
        writeFileSync(filename, 'export interface Item { title: string } export const item = { title: "Slide" };');
        const valid = spawnSync(process.execPath, [executable, '-c', configuration, filename], { encoding: 'utf8' });
        expect(valid.status).toBe(0);
    } finally { rmSync(directory, { recursive: true, force: true }); }
});

it('keeps the official compiler check for cascading updates', async () => {
    const [invalid] = await eslint.lintText("import {useState, useEffect} from 'react'; export function Component({title}: {title: string}) { const [, setTitle] = useState(''); useEffect(() => { setTitle(title); }, [title]); return null; }", { filePath: 'src/lint-effects-fixture.tsx' });
    expect(invalid.messages.map(message => message.ruleId)).toContain('react-hooks/set-state-in-effect');
});

it('checks undefined names in every owned Node tooling directory while allowing Node globals', async () => {
    for (const directory of ['scripts', 'showcase/tooling', 'tests/package']) {
        const filePath = `${directory}/lint-policy-fixture.mjs`;
        const [valid] = await eslint.lintText('console.log(process.cwd());', { filePath });
        expect(valid.messages).toEqual([]);
        const [invalid] = await eslint.lintText('missingToolingName();', { filePath });
        expect(invalid.messages.map(message => message.ruleId)).toContain('no-undef');
    }
});
