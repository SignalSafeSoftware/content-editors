import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { statement } from '../scripts/content-editors-evidence.mjs';
import { bundle } from './private-bundle.mjs';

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
