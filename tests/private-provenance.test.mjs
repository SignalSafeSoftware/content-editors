import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { generateKeyPairSync, sign } from 'node:crypto';
import { readFileSync, readdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { bundle, revision, sha } from './private-bundle.mjs';

const cli = (...args) => execFileSync(process.execPath, ['scripts/private-provenance.mjs', ...args],
    { encoding: 'utf8', stdio: 'pipe', env: { ...process.env, PATH: '' } }).trim();

test('CLI signs both archives offline, preserving the failed run and withholding publication', t => {
    const { directory, output, seal } = bundle(t);
    const pin = seal();
    const id = cli('observe', directory, pin, output);
    assert.match(id, /^[a-f0-9]{64}$/);
    assert.deepEqual(readdirSync(output).sort(), ['observer.der', 'statement.dsse.json']);
    assert.deepEqual(JSON.parse(cli('verify', directory, pin, output, id)), {
        verifiedObservation: true, publish: false, revision, conclusion: 'failure', dependencyFindings: 1, files: 2,
    });
    assert.throws(() => cli('observe', directory, pin, output));
    assert.throws(() => cli('verify', directory, pin, output, '0'.repeat(64)));
    assert.throws(() => cli('verify', directory, pin, output));
    assert.throws(() => cli('publish', directory, pin, output));
    writeFileSync(join(output, 'extra'), 'unexpected');
    assert.throws(() => cli('verify', directory, pin, output, id));
});

test('an offline external signer supplies only the public key and detached signature', t => {
    const { directory, output, seal } = bundle(t);
    const pin = seal();
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const keyFile = output + '.der';
    const request = output + '.pae';
    const signature = output + '.sig';
    const key = publicKey.export({ format: 'der', type: 'spki' });
    writeFileSync(keyFile, key);
    cli('request', directory, pin, request);
    assert.throws(() => cli('request', directory, pin, request));
    writeFileSync(signature, sign(null, readFileSync(request), privateKey));
    assert.throws(() => cli('attach', directory, pin, output, keyFile, '0'.repeat(64), signature));
    assert.equal(cli('attach', directory, pin, output, keyFile, sha(key), signature), sha(key));
    assert.equal(JSON.parse(cli('verify', directory, pin, output, sha(key))).publish, false);
    const link = output + '.link';
    symlinkSync(output, link);
    assert.throws(() => cli('verify', directory, pin, link, sha(key)));
});
