import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertGalleryCohortVersion } from './cohort-policy.mjs';
import { verifyInstalledArchive } from './verify-installed-archive.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixture = path.join(root, 'tests/fixtures/content-editor-security-candidate');
export const metadata = JSON.parse(await readFile(path.join(fixture, 'provenance.json'), 'utf8'));
assert.match(metadata.sourceCommit, /^[a-f0-9]{40}$/);
assert.equal(metadata.sourceRepository, 'https://github.com/SignalSafeSoftware/content-editor-react');
assert.equal(metadata.package, '@signalsafe/content-editor-react');
assert.equal(path.basename(metadata.archive), metadata.archive, 'Archive must be local to the fixture');
const releaseUrl = 'https://registry.npmjs.org/@signalsafe/content-editor-react/-/content-editor-react-0.1.19.tgz';
const response = await fetch(releaseUrl, { redirect: 'error', signal: AbortSignal.timeout(30000) });
assert.equal(response.status, 200, 'The sealed Content release must be available');
const sealedSize = 615473;
const archiveBytes = Buffer.alloc(sealedSize);
let received = 0;
for await (const chunk of response.body) {
    assert.ok(chunk.byteLength <= sealedSize - received, 'Content release exceeds sealed size');
    archiveBytes.set(chunk, received);
    received += chunk.byteLength;
}
assert.equal(received, sealedSize, 'Truncated Content release');
const digest = value => createHash('sha256').update(value).digest('hex');
assert.equal(digest(archiveBytes), metadata.sha256, 'Candidate archive integrity');
const readMember = member => execFileSync('tar', ['-xzOf', '-', member], { input: archiveBytes, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const packaged = JSON.parse(readMember('package/package.json'));
assert.equal(packaged.name, metadata.package);
assert.equal(packaged.version, metadata.version);
assert.equal(packaged.license, 'MIT');
assert.ok(!packaged.private);
const authorities = JSON.parse(readMember('package/dist/source-manifest.json'));
assert.ok(Object.keys(authorities).some(name => name.startsWith('src/')), 'Normal archive source fingerprints');
assert.equal(Object.keys(authorities).length, metadata.fingerprintedInputCount, 'Reviewed source fingerprint count');
// Verify the historical declaration separately from the patched consumer installation.
const mdx = '@mdxeditor/editor';
assert.equal(metadata.securityDependency.package, mdx);
assert.equal(packaged.dependencies[mdx], metadata.securityDependency.version);
assert.equal(packaged.dependencies[mdx], '4.6.3');
const patched = '5.0.7';
export const retainedOverrides = {[metadata.package + '@' + metadata.version]: {[mdx]: patched}};

export async function verifyRetainedContent(consumer, declaredRange) {
    assertGalleryCohortVersion(declaredRange, packaged.version);
    const locked = JSON.parse(await readFile(path.join(consumer, 'package-lock.json'), 'utf8'));
    const record = locked.packages[`node_modules/${metadata.package}`];
    assert.equal(record.version, metadata.version, 'Consumer must use the sealed registry release');
    assert.equal(record.resolved, releaseUrl, 'Content must resolve from the official registry');
    assert.equal(record.integrity, `sha512-${createHash('sha512').update(archiveBytes).digest('base64')}`, 'Registry release must match the approved archive');
    assert.deepEqual(record.dependencies, packaged.dependencies, 'Locked Content dependency declarations changed');
    assert.deepEqual(record.peerDependencies, packaged.peerDependencies, 'Locked Content peer requirements changed');
    const mdxPath = 'node_modules/' + mdx;
    assert.deepEqual(Object.keys(locked.packages).filter(key => key.endsWith(mdxPath)), [mdxPath]);
    const securityRecord = locked.packages[mdxPath];
    assert.equal(securityRecord.version, patched);
    assert.equal(securityRecord.resolved, `https://registry.npmjs.org/@mdxeditor/editor/-/editor-${patched}.tgz`);
    assert.equal(securityRecord.integrity, 'sha512-w0ERbJzVWj2ZGCcCBk0r2XLNUqC7vwta0H9hmUULOkNDnkqTzG4C+Eoijqmeu9ltWD/TPXf16vaoo3mcnYpdRQ==');
    const securityInstalled = JSON.parse(await readFile(path.join(consumer, mdxPath, 'package.json'), 'utf8'));
    assert.equal(securityInstalled.name, mdx);
    assert.equal(securityInstalled.version, securityRecord.version, 'Installed MDX must match the locked security patch');
    assert.deepEqual(securityInstalled.dependencies, securityRecord.dependencies, 'Installed MDX dependency declarations changed');
    // Each consumer is an isolated temporary install removed by check.mjs in its finally block.
    const archive = path.join(consumer, metadata.archive);
    await writeFile(archive, archiveBytes, { flag: 'wx', mode: 0o600 });
    const members = await verifyInstalledArchive(archive, path.join(consumer, 'node_modules', metadata.package));
    assert.equal(members, metadata.memberCount, 'Reviewed archive member count');
    return members;
}
