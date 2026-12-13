import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, lstat, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertGalleryCohortVersion } from './cohort-policy.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture = path.join(root, 'tests/fixtures/content-editor-candidate');
const metadata = JSON.parse(await readFile(path.join(fixture, 'provenance.json'), 'utf8'));
assert.match(metadata.sourceCommit, /^[a-f0-9]{40}$/);
assert.equal(metadata.sourceRepository, 'https://github.com/SignalSafeSoftware/content-editor-react');
assert.equal(metadata.package, '@signalsafe/content-editor-react');
assert.equal(path.basename(metadata.archive), metadata.archive, 'Archive must be local to the fixture');
const archive = path.join(fixture, metadata.archive);
const digest = value => createHash('sha256').update(value).digest('hex');
assert.equal(digest(await readFile(archive)), metadata.sha256, 'Candidate archive integrity');
const tar = args => execFileSync('tar', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const members = tar(['-tf', archive]).trim().split('\n');
assert.equal(new Set(members).size, members.length, 'Duplicate archive members');
for (const member of members) {
    assert.ok(member.startsWith('package/') && !member.includes('..') && !member.includes('\\'), `Unsafe archive member: ${member}`);
}
for (const member of tar(['-tvf', archive]).trim().split('\n')) assert.ok(member.startsWith('-') || member.startsWith('d'), 'Archive links and special files are forbidden');
const packaged = JSON.parse(tar(['-xOf', archive, 'package/package.json']));
assert.equal(packaged.name, metadata.package);
assert.equal(packaged.version, metadata.version);
assert.equal(packaged.license, 'MIT');
assert.ok(!packaged.private);
const authorities = JSON.parse(tar(['-xOf', archive, 'package/dist/source-manifest.json']));
assert.ok(Object.keys(authorities).some(name => name.startsWith('src/')), 'Normal archive source fingerprints');
const authorityFiles = ['package.json', 'package-lock.json'];
const before = await Promise.all(authorityFiles.map(name => readFile(path.join(root, name))));
const declared = JSON.parse(before[0].toString());
assertGalleryCohortVersion(declared.dependencies[metadata.package], packaged.version);
const peers = ['react', 'react-dom', 'bootstrap', 'react-bootstrap', 'typescript', 'vite', '@playwright/test'];
async function peerVersions() {
    return Promise.all(peers.map(async name => JSON.parse(await readFile(path.join(root, 'node_modules', name, 'package.json'), 'utf8')).version));
}
const versions = await peerVersions();
const locked = JSON.parse(before[1].toString());
assert.deepEqual(versions, peers.map(name => locked.packages[`node_modules/${name}`].version), 'Prepare the gallery cohort from the published-lock host peers');

async function unrelatedPackageManifests() {
    const directory = path.join(root, 'node_modules');
    const entries = await readdir(directory, { recursive: true, withFileTypes: true });
    const files = entries.filter(entry => entry.isFile() && entry.name === 'package.json');
    const manifests = [];
    const MANIFEST_READ_CONCURRENCY = 32;
    for (let offset = 0; offset < files.length; offset += MANIFEST_READ_CONCURRENCY) {
        const batch = await Promise.all(files.slice(offset, offset + MANIFEST_READ_CONCURRENCY).map(async entry => {
            const filename = path.join(entry.parentPath, entry.name);
            const relative = path.relative(directory, filename).split(path.sep).join('/');
            if (relative.startsWith(`${metadata.package}/`)) return [];
            return [[relative, digest(await readFile(filename))]];
        }));
        manifests.push(...batch);
    }
    return Object.fromEntries(manifests.flat().sort(([left], [right]) => left.localeCompare(right)));
}
const unrelatedBefore = await unrelatedPackageManifests();

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
let installationAttempted = false;
async function assertAuthorities() {
    const after = await Promise.all(authorityFiles.map(name => readFile(path.join(root, name))));
    for (let index = 0; index < before.length; index++) assert.ok(before[index].equals(after[index]), `${authorityFiles[index]} changed during cohort preparation`);
    assert.deepEqual(await peerVersions(), versions, 'Required host peers and toolchain versions changed');
    assert.deepEqual(await unrelatedPackageManifests(), unrelatedBefore, 'Unrelated installed package manifests changed');
}
try {
    installationAttempted = true;
    execFileSync(npm, ['install', '--no-save', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund', archive], { cwd: root, stdio: 'inherit' });
    const installed = path.join(root, 'node_modules', metadata.package);
    assert.ok(!(await lstat(installed)).isSymbolicLink(), 'Candidate must be installed, not source-linked');
    for (const member of members.filter(name => !name.endsWith('/'))) {
        const expected = execFileSync('tar', ['-xOf', archive, member], { maxBuffer: 64 * 1024 * 1024 });
        const actual = await readFile(path.join(installed, member.slice('package/'.length)));
        assert.ok(expected.equals(actual), `Installed archive bytes differ: ${member}`);
    }
    await assertAuthorities();
    console.log(`Gallery cohort installed: ${metadata.package}@${metadata.version}, archive SHA256 ${metadata.sha256}. ${Object.keys(unrelatedBefore).length} unrelated installed package manifests unchanged. Source commit ${metadata.sourceCommit} is reviewer-established provenance; this offline check does not independently fetch that commit.`);
} catch (error) {
    if (installationAttempted) {
        try {
            execFileSync(npm, ['ci', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund'], { cwd: root, stdio: 'inherit' });
            await assertAuthorities();
        } catch (cleanupError) {
            throw new AggregateError([error, cleanupError], 'Gallery cohort failed and published-lock restoration also failed');
        }
    }
    throw error;
}
