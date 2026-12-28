import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { dispatchInput, privateTransfer, statement } from '../scripts/content-editors-evidence.mjs';
import { bundle, dispatchBundle, sha } from './private-bundle.mjs';

test('the pinned bundle authenticates both subjects and the Page prerequisite', t => {
    const { directory, seal, receipt } = bundle(t);
    const pin = seal();
    const { subject, predicate } = statement(directory, pin);
    assert.deepEqual(subject.map(file => file.name), receipt.packages.map(pkg => pkg.filename));
    assert.deepEqual(predicate.packages[1].requires, receipt.packages[1].requires);
    assert.equal(predicate.sonar.inventoryFailures, 1);
    assert.throws(() => statement(directory, '0'.repeat(64)), /Untrusted/);
    writeFileSync(join(directory, 'archives.zip'), 'replacement');
    assert.throws(() => statement(directory, pin), /Changed GitHub artifact/);
});

test('a matching ZIP digest alone cannot establish the source, run, package or scan', t => {
    const cases = [
        b => { b.context.tree = '0'.repeat(40); },
        b => { b.context.repositoryID = '1'; },
        b => { b.receipt.runAttempt = '2'; },
        b => { b.receipt.publish = true; },
        b => { b.receipt.packages[0].name = '@signalsafe/other'; },
        b => { b.receipt.packages[1].status = 'approved'; },
        b => { b.receipt.packages[1].tag = 'other/v1.0.0'; },
        b => { b.receipt.packages.reverse(); },
        b => { b.receipt.packages.pop(); },
        b => { b.receipt.packages[1].requires[0].resolved = 'stale'; },
        b => { b.receipt.packages[1].requires[0].range = '*'; },
        b => { b.receipt.packages[1].integrity = 'changed'; },
        b => { b.receipt.packages[0].filename = '../different.tgz'; },
        b => { delete b.artifacts.archives[b.receipt.packages[0].filename]; },
        b => { b.artifacts.archives.extra = 'unexpected'; },
        b => { b.artifacts.archives[b.receipt.packages[1].filename] = null; },
        b => { b.artifacts.archives[b.receipt.packages[0].filename] = 'repacked'; },
        b => { b.scan.dependencyRisks[0].status = 'UNKNOWN'; },
        b => { b.scan.revision = 'stale'; },
        b => { b.scan.measures.sca_count_any_issue = null; },
        b => { b.scan.measures.sca_count_any_issue = '0'; },
    ];
    for (const change of cases) {
        const b = bundle(t);
        change(b);
        const pin = b.seal();
        assert.throws(() => statement(b.directory, pin), String(change));
    }
});

// The strict Yarn reader belongs to the shared signer. Inspect the test tar to
// exercise the family-specific binding without importing a sibling repository.
function metadata(input) {
    return { manifest: JSON.parse(execFileSync('/usr/bin/tar', ['-xzOf', '-', 'package/package.json'], { input })) };
}

function readDispatch(b) {
    b.policy.contextSHA256 = b.seal();
    return dispatchInput(b.directory, b.policy, metadata);
}

for (const slot of ['page', 'slide']) {
    test('dispatch binds the selected ' + slot + ' archive, both baselines and Git parent', t => {
        const prior = JSON.parse(readFileSync('packages/' + slot + '/react/package.json'));
        const releases = JSON.parse(readFileSync('docs/release-baseline.json'));
        const b = dispatchBundle(t, slot === 'page' ? { slot } : { slot, version: '0.1.14-rc.1' });
        const { evidence, archives } = readDispatch(b);
        // Exercise the host boundary with a recorder. Only the tested bytes may reach either operation.
        const authority = ({ readQualified }) => ({
            issue: (files, request) => [readQualified(), files, request],
            redeem: (proof, files, request) => [proof, files, request],
        });
        const service = privateTransfer(b.directory, { authority, metadata }, { loadPolicy: () => b.policy });
        assert.deepEqual(service.issue('request'), [evidence, archives, 'request']);
        assert.deepEqual(service.redeem('proof', 'request'), ['proof', archives, 'request']);
        const pkg = b.receipt.packages.find(item => item.status === 'unpublished');
        assert.deepEqual(archives, { [pkg.filename]: b.approved.archive });
        assert.equal(evidence.pkg.slot, slot);
        assert.deepEqual(evidence.previous, pkg.previous);
        assert.equal(evidence.priorVersion, prior.version);
        assert.equal(evidence.previous.version, releases[prior.name.split('/')[1]].version);
        assert.deepEqual(evidence.scan, b.scan);
        assert.deepEqual(evidence.receipt, b.receipt);
        assert.deepEqual(evidence.context, b.context);
        assert.deepEqual(evidence.coverage, JSON.parse(readFileSync('sonar-coverage.json')));
        for (const path of ['scripts/audit-dependencies.mjs',
        '.yarn/patches/picomatch-npm-4.0.7-2906b103fe.patch',
        'scripts/check-paths.mjs', 'scripts/release.mjs', 'scripts/release-policy.mjs', 'sonar-coverage.json', 'upstreams.json']) {
            assert.equal(evidence.inputs[path], sha(readFileSync(path)));
        }
        assert.throws(() => statement(b.directory, b.policy.contextSHA256), /Unexpected evidence/);
        assert.throws(() => dispatchInput(b.directory, b.policy, () => ({ manifest: {} })), /Manifest differs/);
    });
}

test('dispatch rejects the reserved Slide Editor version', t => {
    const b = dispatchBundle(t, { version: '0.1.12' });
    assert.throws(() => readDispatch(b), /Reserved/);
});

test('dispatch needs a version change in the merged revision', t => {
    const { version } = JSON.parse(readFileSync('packages/slide/react/package.json'));
    const b = dispatchBundle(t, { version });
    assert.throws(() => readDispatch(b), /Expected a version change/);
});

for (const [reason, mutate] of [
    ['failed run', b => { b.context.conclusion = 'failure'; }],
    ['different owner', b => { b.context.approval.actorId = '1'; }],
    ['wrong channel', b => { b.policy.approval = 'prerelease'; }],
    ['missing job', b => { b.context.approval.jobs.pop(); }],
    ['rerun', b => { b.context.runAttempt = b.receipt.runAttempt = '2'; }],
    ['stale upstream', b => { b.receipt.packages[0].previous.gitHead = '0'.repeat(40); }],
    ['stale registry state', b => { b.receipt.packages[1].previous.integrity = 'wrong'; }],
    ['different bytes', b => { b.artifacts.candidate[b.receipt.packages[1].filename] = 'repacked'; }],
]) {
    test('dispatch rejects a sealed bundle with ' + reason, t => {
        const b = dispatchBundle(t);
        mutate(b);
        assert.throws(() => readDispatch(b));
    });
}
