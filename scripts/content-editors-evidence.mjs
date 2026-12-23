import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, mkdtempSync, openSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { channel } from './release.mjs';

const slots = ['archives', 'receipt', 'scan'];
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const limit = 16 * 1024 * 1024;

function exactNames(names, expected) {
    assert.deepEqual(names.sort(), expected.sort(), 'Unexpected evidence files');
}

export function regularFile(path) {
    const fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const info = fstatSync(fd);
        assert(info.isFile() && info.size > 0 && info.size <= limit, 'Invalid evidence file');
        return readFileSync(fd);
    } finally {
        closeSync(fd);
    }
}

export function checkDirectory(directory, expected) {
    assert(lstatSync(directory).isDirectory(), 'Expected an evidence directory');
    exactNames(readdirSync(directory), expected);
}

function contextFor(directory, pin) {
    checkDirectory(directory, ['context.json', ...slots.map(slot => slot + '.zip')]);
    const raw = regularFile(join(directory, 'context.json'));
    assert(sha256(raw) === pin, 'Untrusted collection');
    const context = JSON.parse(raw);
    const { revision, tree, runId, runAttempt, conclusion, artifacts } = context;
    assert.match(revision, /^[a-f0-9]{40}$/);
    assert.match(tree, /^[a-f0-9]{40}$/);
    assert(['success', 'failure'].includes(conclusion));
    exactNames(Object.keys(artifacts), [...slots]);
    const ids = slots.map(slot => artifacts[slot].id);
    assert.equal(new Set(ids).size, slots.length);
    for (const id of [runId, runAttempt, ...ids]) assert(typeof id === 'string' && /^[1-9]\d*$/.test(id));
    assert.deepEqual(context, {
        repository: 'SignalSafeSoftware/content-editors', repositoryID: '1504760319', ownerID: '274973613',
        revision, tree, runId, runAttempt, conclusion, artifacts,
        workflow: '.github/workflows/ci.yml', workflowID: '461705912', event: 'push', ref: 'refs/heads/main',
    });
    return context;
}

// Read selected members only, from a private copy of the authenticated bytes. Never unpack into a checkout.
function members(directory, context, slot, names) {
    const bytes = regularFile(join(directory, slot + '.zip'));
    const artifact = context.artifacts[slot];
    assert.deepEqual(artifact, { id: artifact.id, digest: 'sha256:' + sha256(bytes) }, 'Changed GitHub artifact');
    const cwd = mkdtempSync(join(tmpdir(), 'content-editors-zip-'));
    try {
        writeFileSync(join(cwd, 'input.zip'), bytes, { flag: 'wx', mode: 0o600 });
        const unzip = (mode, ...args) => execFileSync('/usr/bin/unzip', [mode, 'input.zip', ...args],
            { cwd, env: { LC_ALL: 'C' }, stdio: 'pipe', maxBuffer: limit, timeout: 10000 });
        // Info-ZIP's long listing includes Unix file type and uncompressed length.
        const entries = unzip('-Zl').toString().trimEnd().split('\n').slice(2, -1);
        assert.equal(entries.length, names.length);
        for (const line of entries) {
            const [mode, version, host, size] = line.split(/\s+/, 4);
            assert.match(mode, /^-[rwx-]{9}$/, 'Expected regular ZIP member');
            assert.match(version, /^\d+\.\d+$/);
            assert.equal(host, 'unx');
            assert.match(size, /^\d+$/);
            assert(Number(size) <= limit, 'Oversized ZIP member');
        }
        exactNames(unzip('-Z1').toString().trimEnd().split('\n'), [...names]);
        return Object.fromEntries(names.map(name => [name, unzip('-p', name)]));
    } finally {
        rmSync(cwd, { recursive: true });
    }
}

function buildInputs({ revision, tree, workflow }) {
    const git = (...args) => execFileSync('/usr/bin/git', ['--no-lazy-fetch', '--no-replace-objects', ...args], {
        env: {
            TMPDIR: tmpdir(), GIT_ALLOW_PROTOCOL: '',
            GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
        },
        stdio: 'pipe', maxBuffer: limit, timeout: 10000,
    });
    assert.equal(git('rev-parse', '--verify', revision + '^{tree}').toString().trim(), tree);
    const paths = [workflow, '.github/actions/setup-packages/action.yml', 'yarn.lock', 'package.json',
        'packages/page/react/package.json', 'packages/slide/react/package.json', 'docs/release-baseline.json', 'upstreams.json'];
    const inputs = Object.fromEntries(paths.map(path => [path, git('cat-file', 'blob', revision + ':' + path)]));
    return {
        hashes: Object.fromEntries(paths.map(path => [path, sha256(inputs[path])])),
        yarn: JSON.parse(inputs['package.json']).packageManager,
        inputs,
    };
}

function distribution(slot, slug, pkg, source, requires) {
    const { name, version, status, filename } = pkg;
    assert.equal(name, '@signalsafe/' + slug);
    assert.equal(source.name, name);
    assert.equal(source.version, version);
    const tag = channel(version);
    assert.equal(pkg.tag, slug + '/v' + version);
    assert(['occupied', 'unpublished'].includes(status));
    assert.deepEqual(pkg.requires, requires);
    assert.equal(filename, 'signalsafe-' + slug + '-' + version + '.tgz');
    return { slot, name, version, status, registry: 'https://registry.npmjs.org', channel: tag, requires };
}

function subjects(directory, context, packages, inputs) {
    assert.equal(packages.length, 2);
    const [page, slide] = packages;
    const pageSource = JSON.parse(inputs['packages/page/react/package.json']);
    const slideSource = JSON.parse(inputs['packages/slide/react/package.json']);
    const first = distribution('page', 'content-editor-react', page, pageSource, []);
    const range = slideSource.dependencies[page.name];
    assert.equal(typeof range, 'string');
    const second = distribution('slide', 'slide-editor-react', slide, slideSource, [
        { name: page.name, range, resolved: page.version },
    ]);
    assert.notEqual(slide.version, '0.1.12', 'Reserved Slide Editor version');
    const contents = members(directory, context, 'archives', [page.filename, slide.filename]);
    return [first, second].map((target, i) => {
        const pkg = packages[i];
        const bytes = contents[pkg.filename];
        const hash = createHash('sha512').update(bytes).digest();
        const digest = { sha256: sha256(bytes), sha512: hash.toString('hex') };
        assert(bytes.length && pkg.sha256 === digest.sha256, 'Artifact checksum mismatch');
        assert.equal(pkg.integrity, 'sha512-' + hash.toString('base64'), 'Yarn integrity mismatch');
        return { ...target, files: [{ name: pkg.filename, digest, size: bytes.length }] };
    });
}

function sonarEvidence(bytes, revision) {
    const scan = JSON.parse(bytes);
    assert.equal(scan.project, 'SignalSafeSoftware_content-editors');
    assert.deepEqual(scan.scope, { branch: 'main' });
    assert(scan.revision === revision && scan.revisionEvidence.isMain === true && scan.revisionEvidence.commit.sha === revision);
    assert(scan.analysisId && scan.task.analysisId === scan.analysisId && scan.task.status === 'SUCCESS');
    assert(Array.isArray(scan.failures) && typeof scan.qualityGate.status === 'string');
    const findings = scan.dependencyRisks.filter(({ status }) => {
        assert(['OPEN', 'CONFIRMED', 'ACCEPTED', 'SAFE', 'FIXED'].includes(status), 'Unknown dependency status');
        return status !== 'SAFE' && status !== 'FIXED';
    }).length;
    assert.equal(scan.measures.sca_count_any_issue, String(findings), 'Incomplete dependency inventory');
    return { sha256: sha256(bytes), analysis: scan.analysisId, gate: scan.qualityGate.status,
        dependencyFindings: findings, inventoryFailures: scan.failures.length };
}

export function statement(directory, pin) {
    const context = contextFor(directory, pin);
    const { inputs, hashes, yarn } = buildInputs(context);
    const raw = members(directory, context, 'receipt', ['rehearsal.json'])['rehearsal.json'];
    const receipt = JSON.parse(raw);
    assert(receipt.publish === false && receipt.revision === context.revision &&
        receipt.runId === context.runId && receipt.runAttempt === context.runAttempt, 'Wrong rehearsal receipt');
    const packages = subjects(directory, context, receipt.packages, inputs);
    const scan = members(directory, context, 'scan', ['sonar-verification.json'])['sonar-verification.json'];
    const sonar = sonarEvidence(scan, context.revision);
    return {
        _type: 'https://in-toto.io/Statement/v1',
        subject: packages.flatMap(pkg => pkg.files.map(({ name, digest }) => ({ name, digest }))),
        predicateType: 'https://github.com/SignalSafeSoftware/content-editors/private-rehearsal/v1',
        predicate: { publish: false, contextSHA256: pin, context, inputs: hashes, yarn,
            receiptSHA256: sha256(raw), sonar, packages },
    };
}
