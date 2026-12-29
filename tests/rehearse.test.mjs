import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { packages, read } from '../scripts/workspaces.mjs';
import { rehearse } from '../scripts/rehearse.mjs';

const page = 'content-editor-react';
const slide = 'slide-editor-react';
const revision = 'b'.repeat(40);

function inputs(t, target = 'all') {
    const directory = mkdtempSync(join(tmpdir(), 'editor-archives-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    mkdirSync(join(directory, 'package'));
    const candidates = {};
    const registry = {};
    const baseline = read('docs/release-baseline.json');
    for (const { slug, pkg } of packages.values()) {
        const { version, integrity } = baseline[slug];
        registry[slug] = { latest: version, integrity, versions: [version] };
        const filename = 'signalsafe-' + slug + '-' + pkg.version + '.tgz';
        writeFileSync(join(directory, 'package/package.json'), JSON.stringify(pkg));
        const archive = execFileSync('/usr/bin/tar', ['-czf', '-', 'package/package.json'], {
            cwd: directory,
            env: { PATH: '/usr/bin:/bin' },
        });
        writeFileSync(join(directory, filename), archive);
        candidates[pkg.name] = {
            filename,
            integrity: 'sha512-' + createHash('sha512').update(archive).digest('base64'),
            sha256: createHash('sha256').update(archive).digest('hex'),
        };
    }
    return { directory, revision, target, evidence: { candidates, revision }, registry, tags: [] };
}

test('the family uses the Page candidate first and never grants publication', t => {
    const data = inputs(t);
    const result = rehearse(data);
    assert.equal(result.publish, false);
    assert.equal(result.revision, revision);
    const [first, second] = result.packages;
    assert.equal(first.name, '@signalsafe/' + page);
    assert.equal(second.tag, slide + '/v' + second.version);
    assert.equal(second.requires[0].resolved, first.version);
    assert.deepEqual(rehearse({ ...data, target: page }).packages, [first]);
    assert.equal(rehearse({ ...data, target: slide }).packages[0].requires[0].resolved, first.previous.version);
});

test('a new Page version cannot satisfy a standalone Slide release until published', t => {
    const { pkg } = packages.get('@signalsafe/' + page);
    const companion = packages.get('@signalsafe/' + slide).pkg;
    const consumer = companion.dependencies;
    const before = { version: pkg.version, range: consumer[pkg.name], slideVersion: companion.version };
    t.after(() => {
        pkg.version = before.version;
        consumer[pkg.name] = before.range;
        companion.version = before.slideVersion;
    });
    companion.version = read('docs/release-baseline.json')[slide].version;
    pkg.version = '99.0.0';
    consumer[pkg.name] = '^99.0.0';
    const data = inputs(t);
    const [first, second] = rehearse(data).packages;
    assert.equal(first.status, 'unpublished');
    assert.equal(second.status, 'occupied');
    assert.equal(second.requires[0].resolved, pkg.version);
    assert.throws(() => rehearse(inputs(t, slide)), /Incompatible/);
});

test('reject missing or stale consumer evidence, altered metadata and release collisions', t => {
    const data = inputs(t);
    const { pkg } = packages.get('@signalsafe/' + page);
    assert.throws(() => rehearse({ ...data, revision: 'f'.repeat(40) }), /Stale/);
    assert.throws(() => rehearse({ ...data, target: 'unknown' }), /Unknown/);
    assert.throws(() => rehearse({ ...data, tags: [page + '/v' + pkg.version] }), /Existing/);
    const { integrity } = data.registry[page];
    data.registry[page].integrity = 'modified';
    assert.throws(() => rehearse(data), /Registry archive/);
    data.registry[page].integrity = integrity;
    data.registry[page].versions.push('99.0.0');
    assert.throws(() => rehearse(data), /Unexpected registry/);
    data.registry[page].versions.pop();
    const { exports } = pkg;
    t.after(() => { pkg.exports = exports; });
    pkg.exports = {};
    assert.throws(() => rehearse(data), /Packed manifest/);
    delete data.evidence.candidates[pkg.name];
    assert.throws(() => rehearse(data), assert.AssertionError);
});

test('hosted evidence is valid for one run and attempt only', t => {
    const data = inputs(t);
    const run = { runId: '8123', runAttempt: '2' };
    Object.assign(data.evidence, run);
    const result = rehearse({ ...data, ...run });
    assert.equal(result.runId, run.runId);
    assert.equal(result.runAttempt, run.runAttempt);
    assert.throws(() => rehearse({ ...data, ...run, runId: '8124' }), /Wrong consumer run/);
    assert.throws(() => rehearse({ ...data, ...run, runAttempt: '3' }), /Wrong consumer attempt/);
});

test('both archives must still match their consumer seals even for a single target', t => {
    const data = inputs(t, slide);
    const candidate = data.evidence.candidates['@signalsafe/' + page];
    const archive = join(data.directory, candidate.filename);
    candidate.integrity = 'sha512-' + 'A'.repeat(86) + '==';
    assert.throws(() => rehearse(data), /Archive integrity/);
    appendFileSync(archive, 'changed');
    assert.throws(() => rehearse(data), /Archive digest/);
    rmSync(archive);
    assert.throws(() => rehearse(data), { code: 'ENOENT' });
});
