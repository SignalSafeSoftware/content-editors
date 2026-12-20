import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { ownerOf } from '../scripts/workspaces.mjs';

const cli = resolve('scripts/workspaces.mjs');
const inventory = (cwd) => JSON.parse(execFileSync(process.execPath, [cli], { cwd, encoding: 'utf8', stdio: 'pipe' }));

test('the CLI preserves npm identities and ownership follows directory boundaries', () => {
    assert.deepEqual(inventory(), {
        'content-editor-react': 'packages/page/react',
        'slide-editor-react': 'packages/slide/react',
    });
    assert.equal(ownerOf('packages/page/react/src/index.ts'), 'content-editor-react');
    assert.equal(ownerOf('packages/slide/react/showcase/src/App.tsx'), 'slide-editor-react');
    assert.equal(ownerOf('packages/page/react-extra/package.json'), undefined);
    assert.equal(ownerOf('yarn.lock'), undefined);
});

test('duplicate identities and nested workspace roots fail before package selection', (t) => {
    const root = mkdtempSync(join(tmpdir(), 'editor-workspaces-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const write = (file, data) => writeFileSync(join(root, file), JSON.stringify(data));
    const workspaces = ['packages/page', 'packages/page/react'];
    mkdirSync(join(root, workspaces[1]), { recursive: true });
    write('package.json', { workspaces });
    write('upstreams.json', { page: 'a', react: 'b' });
    const page = { name: '@signalsafe/page', version: '1.0.0' };
    for (const dir of workspaces) write(dir + '/package.json', page);
    assert.throws(() => inventory(root), /Duplicate workspace identity/);
    write(workspaces[1] + '/package.json', { ...page, name: '@signalsafe/react' });
    assert.throws(() => inventory(root), /Overlapping workspace roots/);
});
