import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, lstat, readdir, mkdtemp, writeFile, rm, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertGalleryCohortVersion } from './cohort-policy.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture = path.join(root, 'tests/fixtures/content-editor-security-candidate');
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
assert.equal(members.length, metadata.memberCount, 'Reviewed archive member count');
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
assert.equal(Object.keys(authorities).length, metadata.fingerprintedInputCount, 'Reviewed source fingerprint count');
assert.equal(packaged.dependencies['@mdxeditor/editor'], '4.6.3', 'Reviewed MDX security minimum');
const authorityFiles = ['package.json', 'package-lock.json'];
const before = await Promise.all(authorityFiles.map(name => readFile(path.join(root, name))));
const declared = JSON.parse(before[0].toString());
assertGalleryCohortVersion(declared.dependencies[metadata.package], packaged.version);
const securityDependency = '@mdxeditor/editor';
const securityVersion = '4.6.3';
assert.equal(metadata.securityDependency.package, securityDependency);
assert.equal(metadata.securityDependency.version, securityVersion);
assert.equal(metadata.securityDependency.resolved, 'https://registry.npmjs.org/@mdxeditor/editor/-/editor-4.6.3.tgz');
assert.match(metadata.securityDependency.integrity, /^sha512-[A-Za-z0-9+/]+=*$/);
const securityManifestPath = path.join(root, 'node_modules', securityDependency, 'package.json');
const securityBefore = JSON.parse(await readFile(securityManifestPath, 'utf8'));
const peers = ['react', 'react-dom', 'bootstrap', 'react-bootstrap', 'typescript', 'vite', '@playwright/test'];
async function peerVersions() {
    return Promise.all(peers.map(async name => JSON.parse(await readFile(path.join(root, 'node_modules', name, 'package.json'), 'utf8')).version));
}
const versions = await peerVersions();
const locked = JSON.parse(before[1].toString());
assert.equal(securityBefore.version, locked.packages[`node_modules/${securityDependency}`].version, 'Prepare from the published-lock MDX version');
const contentBefore = JSON.parse(await readFile(path.join(root, 'node_modules', metadata.package, 'package.json'), 'utf8'));
assert.equal(contentBefore.version, locked.packages[`node_modules/${metadata.package}`].version, 'Prepare from the published-lock Content version');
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
            if (relative === `${metadata.package}/package.json` || relative === `${securityDependency}/package.json`) return [];
            return [[relative, digest(await readFile(filename))]];
        }));
        manifests.push(...batch);
    }
    return Object.fromEntries(manifests.flat().sort(([left], [right]) => left.localeCompare(right)));
}
const unrelatedBefore = await unrelatedPackageManifests();

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
let installationAttempted = false;
const cohort = await mkdtemp(path.join(root, '.gallery-cohort-'));
async function assertAuthorities() {
    const after = await Promise.all(authorityFiles.map(name => readFile(path.join(root, name))));
    for (let index = 0; index < before.length; index++) assert.ok(before[index].equals(after[index]), `${authorityFiles[index]} changed during cohort preparation`);
    assert.deepEqual(await peerVersions(), versions, 'Required host peers and toolchain versions changed');
    assert.deepEqual(await unrelatedPackageManifests(), unrelatedBefore, 'Unrelated installed package manifests changed');
}
try {
    // Qualify only the reviewed package pair; npm install would refresh unrelated ranges.
    const candidateLock = structuredClone(locked);
    const candidate = `file:${archive}`;
    const contentRecord = candidateLock.packages[`node_modules/${metadata.package}`];
    assert.deepEqual(packaged.dependencies, { ...contentRecord.dependencies, [securityDependency]: securityVersion }, 'Candidate changes an unreviewed runtime dependency');
    assert.deepEqual(packaged.peerDependencies, contentRecord.peerDependencies, 'Candidate changes host peer requirements');
    Object.assign(contentRecord, {
        version: packaged.version, resolved: candidate,
        integrity: `sha512-${createHash('sha512').update(await readFile(archive)).digest('base64')}`,
        dependencies: packaged.dependencies,
    });
    const { version, resolved, integrity } = metadata.securityDependency;
    Object.assign(candidateLock.packages[`node_modules/${securityDependency}`], { version, resolved, integrity });
    candidateLock.packages[''].dependencies[metadata.package] = candidate;
    const candidateManifest = { ...declared, dependencies: { ...declared.dependencies, [metadata.package]: candidate } };
    await writeFile(path.join(cohort, 'package.json'), JSON.stringify(candidateManifest));
    await writeFile(path.join(cohort, 'package-lock.json'), JSON.stringify(candidateLock));
    execFileSync(npm, ['ci', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund'], { cwd: cohort, stdio: 'inherit' });
    installationAttempted = true;
    await rm(path.join(root, 'node_modules'), { recursive: true, force: true });
    await rename(path.join(cohort, 'node_modules'), path.join(root, 'node_modules'));
    const installed = path.join(root, 'node_modules', metadata.package);
    assert.ok(!(await lstat(installed)).isSymbolicLink(), 'Candidate must be installed, not source-linked');
    for (const member of members.filter(name => !name.endsWith('/'))) {
        const expected = execFileSync('tar', ['-xOf', archive, member], { maxBuffer: 64 * 1024 * 1024 });
        const actual = await readFile(path.join(installed, member.slice('package/'.length)));
        assert.ok(expected.equals(actual), `Installed archive bytes differ: ${member}`);
    }
    const securityInstalled = JSON.parse(await readFile(securityManifestPath, 'utf8'));
    assert.equal(securityInstalled.version, securityVersion, 'Gallery requires the reviewed MDX security patch');
    assert.deepEqual(securityInstalled.dependencies, securityBefore.dependencies, 'MDX transitive dependency declarations changed');
    await assertAuthorities();
    console.log(`Gallery cohort installed: ${metadata.package}@${metadata.version}, archive SHA256 ${metadata.sha256}. ${Object.keys(unrelatedBefore).length} unrelated installed package manifests unchanged; ${securityDependency}@${securityVersion} is the sole reviewed dependency update. Source commit ${metadata.sourceCommit} is reviewer-established provenance; this offline check does not independently fetch that commit.`);
} catch (error) {
    if (installationAttempted) {
        try {
            execFileSync(npm, ['ci', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund'], { cwd: root, stdio: 'inherit' });
            const restoredSecurity = JSON.parse(await readFile(securityManifestPath, 'utf8'));
            assert.deepEqual(restoredSecurity, securityBefore, 'Published MDX restoration changed its manifest');
            await assertAuthorities();
        } catch (cleanupError) {
            throw new AggregateError([error, cleanupError], 'Gallery cohort failed and published-lock restoration also failed');
        }
    }
    throw error;
} finally {
    await rm(cohort, { recursive: true, force: true });
}
