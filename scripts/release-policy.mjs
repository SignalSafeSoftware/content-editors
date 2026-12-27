import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const successor = {name: 'SignalSafeSoftware/content-editors', id: 1513343452, selector: 'all'};
export const repo = resolve(import.meta.dirname, '..');

export function archiveSeal(pkg, file) {
    assert.equal(pkg.filename, file);
    return pkg;
}

export function checkManifest(packed) {
    for (const hook of ['prepublishOnly', 'prepare']) {
        assert.equal(packed.scripts[hook], undefined, 'Unexpected publishing hook');
    }
    assert.deepEqual(packed.publishConfig, {access: 'public', registry: 'https://registry.npmjs.org/'}, 'Unexpected publish configuration');
}

export function retainEvidence(directory, archives) {
    if (directory) {
        mkdirSync(directory, {mode: 0o700});
        for (const {file, data} of archives) writeFileSync(join(directory, file), data, {flag: 'wx'});
    }
}
