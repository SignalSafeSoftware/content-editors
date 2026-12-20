import assert from 'node:assert/strict';
import { readFile, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { satisfies } from 'semver';

const root = fileURLToPath(new URL('../../', import.meta.url));
export const page = fileURLToPath(new URL('../../../../page/react', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const content = JSON.parse(await readFile(path.join(page, 'package.json'), 'utf8'));
assert.equal(content.name, '@signalsafe/content-editor-react');
assert.equal(await realpath(path.join(root, 'node_modules', content.name)), await realpath(page), 'Gallery must load the sibling Page Editor workspace');
assert.ok(satisfies(content.version, manifest.dependencies[content.name]), 'Page Editor must satisfy the published Slide Editor dependency');
const lock = parse(await readFile(path.resolve(root, '../../../yarn.lock'), 'utf8'));
export const hostVersions = {};
for (const name of ['react', 'react-dom', 'bootstrap', 'react-bootstrap', '@types/react', '@types/react-dom', 'typescript', 'vite', '@playwright/test']) {
    const installed = JSON.parse(await readFile(path.join(root, 'node_modules', name, 'package.json'), 'utf8'));
    const descriptor = `${name}@npm:${manifest.devDependencies[name]}`;
    const key = Object.keys(lock).find(group => group.split(', ').includes(descriptor));
    assert.equal(installed.version, lock[key]?.version, `Locked gallery peer/tool version: ${name}`);
    hostVersions[name] = installed.version;
}
console.log(`Slide gallery uses the local Page Editor workspace ${content.name}@${content.version} with locked peers.`);
