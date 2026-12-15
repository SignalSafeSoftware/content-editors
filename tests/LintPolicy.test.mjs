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

it('preserves direct-owner imports and accessible authored JSX', async () => {
    const [forwarding] = await eslint.lintText("export { value } from './owner';", { filePath: 'src/lint-policy-fixture.ts' });
    expect(forwarding.messages.map(message => message.ruleId)).toContain('no-restricted-syntax');
    const [image] = await eslint.lintText('export const picture = <img src="photo.png" />;', { filePath: 'src/lint-policy-fixture.tsx' });
    expect(image.messages.map(message => message.ruleId)).toContain('jsx-a11y/alt-text');
});

it('retains TypeScript rules through the native syntax-aware linter', () => {
    const directory = mkdtempSync(path.join(tmpdir(), 'slide-lint-policy-'));
    try {
        const filename = path.join(directory, 'fixture.tsx');
        const configuration = fileURLToPath(new URL('../.oxlintrc.json', import.meta.url));
        const executable = fileURLToPath(new URL('../node_modules/oxlint/bin/oxlint', import.meta.url));
        writeFileSync(filename, 'export const weak: any = 1; const unused = 2;');
        const invalid = spawnSync(process.execPath, [executable, '-c', configuration, '--format=json', filename], { encoding: 'utf8' });
        expect(invalid.status).toBe(1);
        expect(JSON.parse(invalid.stdout).diagnostics.map(message => message.code)).toEqual(expect.arrayContaining([
            'typescript(no-explicit-any)', 'eslint(no-unused-vars)',
        ]));
        writeFileSync(filename, 'export interface Item { title: string } export const item = { title: "Slide" };');
        const valid = spawnSync(process.execPath, [executable, '-c', configuration, filename], { encoding: 'utf8' });
        expect(valid.status).toBe(0);
    } finally { rmSync(directory, { recursive: true, force: true }); }
});

it('retains React Hooks checks with the supported TypeScript syntax parser', async () => {
    const [invalid] = await eslint.lintText("import {useState} from 'react'; export function Component({enabled}: {enabled: boolean}) { if (enabled) useState(0); return null; }", { filePath: 'src/lint-hooks-fixture.tsx' });
    expect(invalid.messages.map(message => message.ruleId)).toContain('react-hooks/rules-of-hooks');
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
