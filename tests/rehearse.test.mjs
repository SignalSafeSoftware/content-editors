import assert from 'node:assert/strict';
import test from 'node:test';
import { packages, read } from '../scripts/workspaces.mjs';
import { rehearse } from '../scripts/rehearse.mjs';

const page = 'content-editor-react';
const slide = 'slide-editor-react';
const revision = 'b'.repeat(40);

function inputs(target = 'all') {
    const candidates = {};
    const registry = {};
    const baseline = read('docs/release-baseline.json');
    for (const { slug, pkg } of packages.values()) {
        const { version, integrity } = baseline[slug];
        registry[slug] = { latest: version, integrity, versions: [version] };
        candidates[pkg.name] = {
            pkg: structuredClone(pkg),
            filename: 'signalsafe-' + slug + '-' + pkg.version + '.tgz',
            integrity,
            sha256: 'a'.repeat(64),
        };
    }
    return { revision, target, evidence: { candidates, revision }, registry, tags: [] };
}

test('the family uses the Page candidate first and never grants publication', () => {
    const result = rehearse(inputs());
    assert.equal(result.publish, false);
    assert.equal(result.revision, revision);
    const [first, second] = result.packages;
    assert.equal(first.name, '@signalsafe/' + page);
    assert.equal(second.tag, slide + '/v' + second.version);
    assert.equal(second.requires[0].resolved, first.version);
    assert.deepEqual(rehearse(inputs(page)).packages, [first]);
    assert.equal(rehearse(inputs(slide)).packages[0].requires[0].resolved, first.previous.version);
});

test('a new Page version cannot satisfy a standalone Slide release until published', t => {
    const { pkg } = packages.get('@signalsafe/' + page);
    const consumer = packages.get('@signalsafe/' + slide).pkg.dependencies;
    const before = { version: pkg.version, range: consumer[pkg.name] };
    t.after(() => {
        pkg.version = before.version;
        consumer[pkg.name] = before.range;
    });
    pkg.version = '99.0.0';
    consumer[pkg.name] = '^99.0.0';
    const [first, second] = rehearse(inputs()).packages;
    assert.equal(first.status, 'unpublished');
    assert.equal(second.status, 'occupied');
    assert.equal(second.requires[0].resolved, pkg.version);
    assert.throws(() => rehearse(inputs(slide)), /Incompatible/);
});

test('reject missing or stale consumer evidence, altered metadata and release collisions', () => {
    const data = inputs();
    const candidate = data.evidence.candidates['@signalsafe/' + page];
    assert.throws(() => rehearse({ ...data, revision: 'f'.repeat(40) }), /Stale/);
    assert.throws(() => rehearse({ ...data, target: 'unknown' }), /Unknown/);
    assert.throws(() => rehearse({ ...data, tags: [page + '/v' + candidate.pkg.version] }), /Existing/);
    data.registry[page].integrity = 'modified';
    assert.throws(() => rehearse(data), /Registry archive/);
    data.registry[page] = inputs().registry[page];
    data.registry[page].versions.push('99.0.0');
    assert.throws(() => rehearse(data), /Unexpected registry/);
    data.registry[page].versions.pop();
    candidate.pkg.exports = {};
    assert.throws(() => rehearse(data), /Packed manifest/);
    delete data.evidence.candidates[candidate.pkg.name];
    assert.throws(() => rehearse(data), assert.AssertionError);
});
