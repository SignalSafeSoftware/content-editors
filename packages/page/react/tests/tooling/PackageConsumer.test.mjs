// @vitest-environment node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { matcherPin } from '../../../../../scripts/check-paths.mjs';
import { afterEach, expect, it, vi } from 'vitest';
const execution = vi.hoisted(() => ({ commands: [], missing: false }));
vi.mock('../../../../../scripts/release.mjs', () => ({packForConsumer: () => 'sha512-yarn'}));
vi.mock('node:child_process', () => ({ execFileSync: vi.fn((command, args, options) => {
    execution.commands.push({command,args,options});
    if(args[0] === 'pack') {
        const pkg = JSON.parse(readFileSync(path.join(options.cwd,'package.json'),'utf8'));
        const files = Object.values(pkg.exports).flatMap(target => typeof target === 'string' ? [target] : [target.types,target.import]);
        return JSON.stringify([{filename:'fixture.tgz', integrity:'sha512-fixture', files: execution.missing ? [] : files.map(file=>({path:file.slice(2)}))}]);
    }
    if(args[0] === 'install') {
        expect(args).toContain('--package-lock-only');
        const owner = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
        expect(owner.dependencies).not.toHaveProperty('@puckeditor/core');
        expect(owner.peerDependencies).not.toHaveProperty('@puckeditor/core');
        expect(owner.devDependencies).not.toHaveProperty('@puckeditor/core');
        const packages = {'node_modules/picomatch': matcherPin, [`node_modules/${owner.name}`]: {integrity:'sha512-yarn'}};
        if (execution.unexpected) packages[execution.unexpected.path] = execution.unexpected.entry;
        writeFileSync(path.join(options.cwd, 'package-lock.json'), JSON.stringify({packages}));
    }
    if(args[0] === 'ci') {
        if (execution.unsafePath) writeFileSync(path.join(options.cwd, 'invalid\nname'), '');
        const pkg = JSON.parse(readFileSync(path.join(options.cwd,'package.json'),'utf8'));
        expect(pkg.dependencies['@signalsafe/content-editor-react']).toMatch(/^file:/);
        expect(pkg.dependencies).not.toHaveProperty('@puckeditor/core');
        mkdirSync(path.join(options.cwd,'node_modules/@signalsafe/content-editor-react'),{recursive:true});
        mkdirSync(path.join(options.cwd,'node_modules/typescript'),{recursive:true});
        writeFileSync(path.join(options.cwd,'node_modules/typescript/package.json'), JSON.stringify({bin:{tsc:'compiler-cli.cjs'}}));
    }
    if(args.at(-1) === 'build') {
        const source = readFileSync(path.join(options.cwd,'consumer.tsx'),'utf8');
        expect(source).toContain('ContentWorkspaceTab');
        expect(source).toContain('/styles.css');
        expect(source).toContain('/JsonEditor.css');
        expect(source).not.toContain('/src/');
    }
    return '';
}) }));
import { checkPackage } from '../../scripts/check-package.mjs';
afterEach(()=>{execution.commands.length=0;execution.missing=false;execution.unsafePath=false;execution.unexpected=undefined;vi.restoreAllMocks();});
it('qualifies every declared export through an isolated normal install, strict compilation and browser build',()=>{
    vi.spyOn(console,'log').mockImplementation(()=>{});
    const result=checkPackage();
    expect(result.integrity).toBe('sha512-yarn');
    expect(result.modules).toBe(116);
    expect(execution.commands.map(call=>call.args[0])).toEqual(['pack','install','ci','audit',expect.stringContaining('/typescript/compiler-cli.cjs'),expect.stringContaining('/vite/bin/vite.js')]);
    expect(execution.commands[1].args).toContain('--strict-peer-deps');
    expect(execution.commands[1].args).toContain('--engine-strict');
    expect(existsSync(execution.commands[1].options.cwd)).toBe(false);
});
it('rejects missing packed targets before installation and still removes the disposable consumer',()=>{
    execution.missing=true;
    expect(checkPackage).toThrow('Missing export target');
    expect(existsSync(execution.commands[0].args.at(-1))).toBe(false);
});
it('runs the named CLI entry point with the same verification and cleanup',async()=>{
    const argv=process.argv;vi.spyOn(console,'log').mockImplementation(()=>{});vi.resetModules();
    try {process.argv=[process.execPath,fileURLToPath(new URL('../../scripts/check-package.mjs',import.meta.url))];await import('../../scripts/check-package.mjs');expect(execution.commands).toHaveLength(6);}
    finally{process.argv=argv;}
});

it.each([
    {path:'node_modules/example/node_modules/flat',entry:{name:'flat'}},
    {path:'node_modules/aliased',entry:{name:'@puckeditor/core'}},
])('rejects the removed runtime and its transitive aliases before installation: $path', unexpected => {
    execution.unexpected=unexpected;
    expect(checkPackage).toThrow('Unexpected editor');
    expect(execution.commands.map(call=>call.args[0])).toEqual(['pack','install']);
});

it('checks the installed consumer paths before launching Vite', () => {
    execution.unsafePath = true;
    expect(checkPackage).toThrow('Line terminator in build path');
    expect(execution.commands.some(call => call.args.at(-1) === 'build')).toBe(false);
});
