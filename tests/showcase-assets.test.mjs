import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

test('prepare the standalone JSON editor, reuse it offline and reject changed bytes', (t) => {
    const root = mkdtempSync(join(tmpdir(), 'showcase-json-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const script = resolve('scripts/showcase-assets.mjs');
    const run = (...args) => execFileSync(process.execPath, [script, ...args], {
        cwd: root, env: { ...process.env, PATH: root }, stdio: 'pipe',
    });
    assert.throws(() => run('page', '../outside'), /Expected one gallery name/);
    assert.throws(() => run('../outside'), /Expected page or slide/);
    const directory = join(root, 'assets/public/jsoneditor');
    const prepare = () => run('page');
    prepare();
    const editor = join(directory, 'jsoneditor-minimalist.min.js');
    assert.doesNotMatch(readFileSync(editor, 'utf8'), /URI\.js v4\.4\.1|removeDotSegments|pctDecChars/);
    const worker = join(directory, 'ace/worker-json.js');
    rmSync(worker);
    prepare();
    assert.deepEqual(readFileSync(worker), readFileSync('node_modules/ace-builds/src-min-noconflict/worker-json.js'));
    const slide = join(root, 'showcase/public/jsoneditor');
    mkdirSync(slide, { recursive: true });
    copyFileSync(editor, join(slide, 'jsoneditor-minimalist.min.js'));
    run('slide');
    assert.deepEqual(readFileSync(join(slide, 'ace/worker-json.js')), readFileSync(worker));
    writeFileSync(editor, 'changed');
    assert.throws(prepare, /Invalid minimalist JSONEditor asset/);
});
