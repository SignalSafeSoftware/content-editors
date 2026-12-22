import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import semver from 'semver';
import { packages, read } from './workspaces.mjs';

const page = 'content-editor-react';
const slide = 'slide-editor-react';
const order = [page, slide];

function checkCandidate({ filename, integrity, sha256 }, pkg, directory) {
    assert.equal(filename, pkg.name.slice(1).replace('/', '-') + '-' + pkg.version + '.tgz');
    const input = readFileSync(join(directory, filename));
    assert.equal(createHash('sha256').update(input).digest('hex'), sha256, 'Archive digest changed');
    assert.equal('sha512-' + createHash('sha512').update(input).digest('base64'), integrity, 'Archive integrity changed');
    const manifest = execFileSync('/usr/bin/tar', ['-xzOf', '-', 'package/package.json'], {
        input, encoding: 'utf8',
        env: { PATH: '/usr/bin:/bin' },
    });
    assert.deepEqual(JSON.parse(manifest), pkg, 'Packed manifest differs from workspace');
    return { filename, integrity, sha256 };
}

export function rehearse({ revision, runId, runAttempt, directory, evidence, registry, tags, target }) {
    assert.match(revision, /^[a-f0-9]{40}$/);
    assert.equal(evidence.revision, revision, 'Stale consumer evidence');
    assert.equal(evidence.runId, runId, 'Wrong consumer run');
    assert.equal(evidence.runAttempt, runAttempt, 'Wrong consumer attempt');
    assert.deepEqual(new Set(Object.keys(evidence.candidates)), new Set(packages.keys()));
    assert.equal(packages.size, order.length);
    assert(['all', ...order].includes(target), 'Unknown rehearsal target');
    const baseline = read('docs/release-baseline.json');
    const upstreams = read('upstreams.json');
    const receipts = [];
    for (const slug of order) {
        const name = '@signalsafe/' + slug;
        const { pkg } = packages.get(name);
        const { version } = pkg;
        const previous = baseline[slug];
        const { latest, versions, integrity } = registry[slug];
        assert.equal(latest, previous.version, 'Refresh the registry baseline');
        assert.equal(semver.maxSatisfying(versions, '*'), latest, 'Unexpected registry versions');
        assert.equal(integrity, previous.integrity, 'Registry archive changed');
        const archive = checkCandidate(evidence.candidates[name], pkg, directory);
        if (target !== 'all' && target !== slug) continue;
        assert(semver.gte(version, latest), 'Version regression');
        assert(slug !== slide || version !== '0.1.12', 'Reserved Slide version');
        const tag = slug + '/v' + version;
        assert(!tags.includes(tag), 'Existing release tag');
        const requires = [];
        if (slug === slide) {
            const range = pkg.dependencies['@signalsafe/' + page];
            const resolved = target === slide ? baseline[page].version : receipts[0].version;
            assert(semver.satisfies(resolved, range), 'Incompatible Page Editor prerequisite');
            requires.push({ name: '@signalsafe/' + page, range, resolved });
        }
        const status = versions.includes(version) ? 'occupied' : 'unpublished';
        receipts.push({ name, version, tag, status, requires, previous: { ...previous, gitHead: upstreams[slug] }, ...archive });
    }
    return { publish: false, revision, runId, runAttempt, packages: receipts };
}
