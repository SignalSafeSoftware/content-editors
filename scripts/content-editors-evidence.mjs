import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, lstatSync, mkdtempSync, openSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { approve, assertRehearsalReceipt, channel } from './release.mjs';

const slots = ['archives', 'receipt', 'scan'];
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const limit = 16 * 1024 * 1024;

function exactNames(names, expected) {
    const compare = (a, b) => a.localeCompare(b, 'en');
    assert.deepEqual(names.toSorted(compare), expected.toSorted(compare), 'Unexpected evidence files');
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

function contextFor(directory, pin, dispatch) {
    const expected = dispatch ? [...slots, 'candidate'] : slots;
    checkDirectory(directory, ['context.json', ...expected.map(slot => slot + '.zip')]);
    const raw = regularFile(join(directory, 'context.json'));
    assert(sha256(raw) === pin, 'Untrusted collection');
    const context = JSON.parse(raw);
    assert(raw.equals(Buffer.from(JSON.stringify(context))), 'Noncanonical context');
    const { revision, tree, runId, runAttempt, conclusion, artifacts } = context;
    assert.match(revision, /^[a-f0-9]{40}$/);
    assert.match(tree, /^[a-f0-9]{40}$/);
    assert(['success', 'failure'].includes(conclusion));
    exactNames(Object.keys(artifacts), expected);
    const ids = expected.map(slot => artifacts[slot].id);
    assert.equal(new Set(ids).size, expected.length);
    for (const id of [runId, runAttempt, ...ids]) assert(typeof id === 'string' && /^[1-9]\d*$/.test(id));
    assert.deepEqual(context, {
        repository: 'SignalSafeSoftware/content-editors', repositoryID: '1513343452', ownerID: '274973613',
        revision, tree, runId, runAttempt, conclusion, artifacts,
        workflow: '.github/workflows/ci.yml', workflowID: '469915064', event: dispatch ? 'workflow_dispatch' : 'push', ref: 'refs/heads/main',
        ...(dispatch ? { approval: context.approval } : {}),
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

function git(...args) {
    return execFileSync('/usr/bin/git', ['--no-lazy-fetch', '--no-replace-objects', ...args], {
        env: {
            TMPDIR: tmpdir(), GIT_ALLOW_PROTOCOL: '',
            GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
        },
        stdio: 'pipe', maxBuffer: limit, timeout: 10000,
    });
}

function buildInputs({ revision, tree, workflow }, dispatch) {
    assert.equal(git('rev-parse', '--verify', revision + '^{tree}').toString().trim(), tree);
    const paths = [workflow, '.github/actions/setup-packages/action.yml', 'yarn.lock', 'package.json',
        'packages/page/react/package.json', 'packages/slide/react/package.json', 'docs/release-baseline.json', 'upstreams.json'];
    if (dispatch) paths.push('scripts/audit-dependencies.mjs',
        '.yarn/patches/picomatch-npm-4.0.7-2906b103fe.patch',
        'sonar-coverage.json', 'scripts/check-paths.mjs', 'scripts/release.mjs', 'scripts/release-policy.mjs');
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
    const targets = [first, second].map((target, i) => {
        const pkg = packages[i];
        const bytes = contents[pkg.filename];
        const hash = createHash('sha512').update(bytes).digest();
        const digest = { sha256: sha256(bytes), sha512: hash.toString('hex') };
        assert(bytes.length && pkg.sha256 === digest.sha256, 'Artifact checksum mismatch');
        assert.equal(pkg.integrity, 'sha512-' + hash.toString('base64'), 'Yarn integrity mismatch');
        return { ...target, files: [{ name: pkg.filename, digest, size: bytes.length }] };
    });
    return { targets, contents };
}

function sonarEvidence(bytes, revision, scan) {
    assert.equal(scan.project, 'SignalSafeSoftware_content-editors-successor');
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

function report(raw) {
    const parsed = JSON.parse(raw);
    assert(raw.equals(Buffer.from(JSON.stringify(parsed))) ||
        raw.equals(Buffer.from(JSON.stringify(parsed, null, 2) + '\n')), 'Noncanonical report');
    return parsed;
}

function reconstruct(directory, pin, dispatch) {
    const context = contextFor(directory, pin, dispatch);
    const { inputs, hashes, yarn } = buildInputs(context, dispatch);
    const raw = members(directory, context, 'receipt', ['rehearsal.json'])['rehearsal.json'];
    const receipt = report(raw);
    assertRehearsalReceipt(receipt);
    assert(receipt.revision === context.revision &&
        receipt.runId === context.runId && receipt.runAttempt === context.runAttempt, 'Wrong rehearsal receipt');
    const { targets: packages, contents } = subjects(directory, context, receipt.packages, inputs);
    const scan = members(directory, context, 'scan', ['sonar-verification.json'])['sonar-verification.json'];
    const inventory = report(scan);
    const sonar = sonarEvidence(scan, context.revision, inventory);
    return { context, inputs, hashes, yarn, receipt, raw, packages, contents, inventory, sonar };
}

export function statement(directory, pin) {
    const { context, hashes, yarn, raw, packages, sonar } = reconstruct(directory, pin, false);
    return {
        _type: 'https://in-toto.io/Statement/v1',
        subject: packages.flatMap(pkg => pkg.files.map(({ name, digest }) => ({ name, digest }))),
        predicateType: 'https://github.com/SignalSafeSoftware/content-editors/private-rehearsal/v1',
        predicate: { publish: false, contextSHA256: pin, context, inputs: hashes, yarn,
            receiptSHA256: sha256(raw), sonar, packages },
    };
}

function authorize(context, receipt, policy) {
    const { approval, revision, runId, runAttempt, ref, repository } = context;
    assert.equal(policy.repo, 'content-editors');
    assert.equal(context.conclusion, 'success');
    assert.equal(revision, policy.revision);
    assert.equal(runId, policy.runId);
    assert.equal(approval.pull.number, policy.pull);
    assert(Number.isSafeInteger(policy.pull) && policy.pull > 0);
    assert.match(approval.actor, /^[a-zA-Z0-9-]+$/);
    assert(Number.isFinite(Date.parse(approval.createdAt)));
    assert(approval.pull.labels.every(label => typeof label.name === 'string'));
    assert.deepEqual(approval.jobs, policy.required, 'Incomplete required checks');
    return approve({
        GITHUB_ACTOR: approval.actor, GITHUB_ACTOR_ID: approval.actorId, GITHUB_TRIGGERING_ACTOR: approval.triggeringActor,
        GITHUB_RUN_ID: runId, GITHUB_RUN_ATTEMPT: runAttempt, GITHUB_REF: ref, GITHUB_SHA: revision,
        GITHUB_REPOSITORY: repository, RELEASE_CANDIDATE: policy.candidate, RELEASE_APPROVAL: policy.approval,
    }, revision, approval.pull, receipt);
}

function baseline(inputs, receipt) {
    const releases = JSON.parse(inputs['docs/release-baseline.json']);
    const upstreams = JSON.parse(inputs['upstreams.json']);
    for (const { name, previous } of receipt.packages) {
        const slug = name.slice('@signalsafe/'.length);
        assert.deepEqual(previous, { ...releases[slug], gitHead: upstreams[slug] });
        assert.match(previous.gitHead, /^[a-f0-9]{40}$/);
        assert.match(previous.integrity, /^sha512-[A-Za-z0-9+/]{86}==$/);
        assert.equal(channel(previous.version), 'latest');
    }
}

// The shared transfer verifier enforces the complete Yarn header and file profile.
// Bind its input here to this exact workspace without executing candidate code.
function checkManifest(packed, source) {
    assert.deepEqual(packed, JSON.parse(source), 'Manifest differs from source');
    assert.deepEqual(packed.publishConfig, { access: 'public', registry: 'https://registry.npmjs.org/' });
    for (const hook of ['preinstall', 'install', 'postinstall']) assert(!Object.hasOwn(packed.scripts, hook));
}

export function dispatchInput(directory, policy, metadata) {
    const { context, inputs, hashes, yarn, receipt, packages, contents, inventory } =
        reconstruct(directory, policy.contextSHA256, true);
    assert.equal(yarn, 'yarn@4.19.0');
    const tag = authorize(context, receipt, policy);
    baseline(inputs, receipt);
    const index = packages.findIndex(item => item.name + '@' + item.version === policy.candidate);
    const pkg = packages[index];
    assert.equal(pkg.channel, tag);
    const source = 'packages/' + pkg.slot + '/react/package.json';
    const prior = JSON.parse(git('cat-file', 'blob', context.revision + '^1:' + source));
    assert.equal(prior.name, pkg.name);
    assert.notEqual(prior.version, pkg.version, 'Expected a version change in the merged revision');
    const filename = pkg.files[0].name;
    const archives = members(directory, context, 'candidate', [filename]);
    assert(archives[filename].equals(contents[filename]), 'Candidate differs from tested bytes');
    checkManifest(metadata(archives[filename]).manifest, inputs[source]);
    const evidence = { context, yarn, inputs: hashes, scan: inventory, coverage: JSON.parse(inputs['sonar-coverage.json']),
        receipt, pkg, priorVersion: prior.version, previous: receipt.packages[index].previous };
    return { evidence, archives };
}

// Installed on the trusted host with the independently pinned Platform verifier.
// The caller supplies a captured request, never a replacement package or evidence reader.
export function privateTransfer(directory, { authority, metadata }, services) {
    const read = () => dispatchInput(directory, services.loadPolicy(), metadata);
    const verifier = authority({ ...services, readQualified: () => read().evidence });
    return Object.freeze({
        issue: request => verifier.issue(read().archives, request),
        redeem: (proof, request) => verifier.redeem(proof, read().archives, request),
    });
}
