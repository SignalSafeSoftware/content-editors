import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { checkManifest, retainEvidence } from '../scripts/release-policy.mjs';

test('Content Editors requires an explicit registry and rejects build hooks allowed by other families', () => {
    const publishConfig = {access: 'public', registry: 'https://registry.npmjs.org/'};
    checkManifest({publishConfig, scripts: {}});
    for (const hook of ['prepare', 'prepublishOnly']) {
        assert.throws(() => checkManifest({publishConfig, scripts: {[hook]: 'npm run build'}}), /Unexpected publishing hook/);
    }
    assert.throws(() => checkManifest({publishConfig: {access: 'public'}, scripts: {}}), /Unexpected publish configuration/);
});

test('a duplicate archive cannot replace retained evidence', t => {
    const root = mkdtempSync(join(tmpdir(), 'editor-evidence-'));
    t.after(() => rmSync(root, {recursive: true, force: true}));
    const directory = join(root, 'retained');
    const file = 'page.tgz';
    assert.throws(() => retainEvidence(directory, [
        {file, data: 'tested'}, {file, data: 'replacement'},
    ]), {code: 'EEXIST'});
    assert.equal(readFileSync(join(directory, file), 'utf8'), 'tested');
});
