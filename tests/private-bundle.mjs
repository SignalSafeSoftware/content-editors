import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { channel } from '../scripts/release.mjs';

export const sha = data => createHash('sha256').update(data).digest('hex');
const root = join(import.meta.dirname, '..');
const git = ref => execFileSync('/usr/bin/git', ['rev-parse', ref], { encoding: 'utf8', cwd: root }).trim();
export const revision = git('HEAD');
const tree = git('HEAD^{tree}');

export function bundle(t, source = { revision, tree }) {
    const { revision: commit, tree: rootTree, archive, candidate } = source;
    const base = mkdtempSync(join(tmpdir(), 'content-editors-observe-'));
    t.after(() => rmSync(base, { recursive: true, force: true }));
    const directory = join(base, 'bundle');
    mkdirSync(directory);
    const context = {
        repository: 'SignalSafeSoftware/content-editors', repositoryID: '1513343452', ownerID: '274973613',
        revision: commit, tree: rootTree, runId: '12', runAttempt: '1', workflow: '.github/workflows/ci.yml', workflowID: '469915064',
        event: 'push', ref: 'refs/heads/main', conclusion: 'failure', artifacts: {},
    };
    const receipt = { revision: commit, runId: '12', runAttempt: '1', publish: false, packages: [] };
    const scan = {
        project: 'SignalSafeSoftware_content-editors-successor', scope: { branch: 'main' }, revision: commit,
        revisionEvidence: { isMain: true, commit: { sha: commit } },
        task: { analysisId: 'scan', status: 'SUCCESS' }, analysisId: 'scan', qualityGate: { status: 'OK' },
        failures: ['open finding'], measures: { sca_count_any_issue: '1' }, dependencyRisks: [{ status: 'OPEN' }, { status: 'SAFE' }, { status: 'FIXED' }],
    };
    const archives = {};
    const artifacts = { archives };
    for (const slot of ['page', 'slide']) {
        const { name, version, dependencies } = JSON.parse(readFileSync('packages/' + slot + '/react/package.json'));
        const slug = name.slice('@signalsafe/'.length);
        const filename = 'signalsafe-' + slug + '-' + version + '.tgz';
        const content = candidate === name ? archive : 'test-' + slot;
        archives[filename] = content;
        const integrity = 'sha512-' + createHash('sha512').update(content).digest('base64');
        const page = receipt.packages[0];
        const requires = page ? [{ name: page.name, range: dependencies[page.name], resolved: page.version }] : [];
        receipt.packages.push({ name, version, status: 'occupied', tag: slug + '/v' + version, filename,
            integrity, sha256: sha(content), requires });
    }
    function seal() {
        artifacts.receipt = { 'rehearsal.json': JSON.stringify(receipt, null, 2) + '\n' };
        artifacts.scan = { 'sonar-verification.json': JSON.stringify(scan) };
        let index = 0;
        for (const [slot, items] of Object.entries(artifacts)) {
            const cwd = join(base, slot);
            mkdirSync(cwd);
            for (const [name, bytes] of Object.entries(items)) {
                if (bytes === null) symlinkSync('other', join(cwd, name));
                else writeFileSync(join(cwd, name), bytes);
            }
            const file = join(directory, slot + '.zip');
            execFileSync('/usr/bin/zip', ['-qy', file, ...Object.keys(items)], { cwd, env: { LC_ALL: 'C' } });
            context.artifacts[slot] = { id: String(++index), digest: 'sha256:' + sha(readFileSync(file)) };
        }
        const raw = JSON.stringify(context);
        writeFileSync(join(directory, 'context.json'), raw);
        return sha(raw);
    }
    return { directory, receipt, scan, artifacts, context, seal, output: join(base, 'observation') };
}

const read = path => JSON.parse(readFileSync(path));

function localWire(version, tag, manifest) {
    mkdirSync('package');
    writeFileSync('package/package.json', JSON.stringify(manifest, null, 2));
    const archive = execFileSync('/usr/bin/tar', ['-czf', '-', 'package/package.json'], { env: { COPYFILE_DISABLE: '1' } });
    return { approved: { archive } };
}

// Unreferenced Git objects in an isolated repository. Never point the verifier
// at a staged working tree, local branch, real credential or writable registry.
function dispatchSource(t, slot, version) {
    const original = process.cwd();
    const scratch = mkdtempSync(join(tmpdir(), 'content-dispatch-'));
    t.after(() => {
        process.chdir(original);
        rmSync(scratch, { recursive: true, force: true });
    });
    process.chdir(scratch);
    const run = (...args) => execFileSync('/usr/bin/git', ['-c', 'user.name=fixture', '-c', 'user.email=test@example.invalid', ...args],
        { encoding: 'utf8', env: { TMPDIR: tmpdir(), GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' } }).trim();
    run('init', '--quiet', '--object-format=sha1');
    for (const path of ['.github/workflows/ci.yml', '.github/actions/setup-packages/action.yml', 'yarn.lock', 'package.json',
        'packages/page/react/package.json', 'packages/slide/react/package.json', 'docs/release-baseline.json',
        'upstreams.json', 'scripts/audit-dependencies.mjs',
        '.yarn/patches/picomatch-npm-4.0.7-2906b103fe.patch',
        'sonar-coverage.json', 'scripts/check-paths.mjs', 'scripts/release.mjs', 'scripts/release-policy.mjs']) {
        mkdirSync(dirname(path), { recursive: true });
        copyFileSync(join(root, path), path);
    }
    run('add', '.');
    const parent = run('commit-tree', run('write-tree'), '-m', 'before');
    const path = 'packages/' + slot + '/react/package.json';
    const manifest = { ...read(path), version };
    writeFileSync(path, JSON.stringify(manifest));
    run('add', path);
    const tree = run('write-tree');
    return { manifest, tree, revision: run('commit-tree', tree, '-p', parent, '-m', 'after') };
}

export function dispatchBundle(t, { slot = 'slide', jobs = ['Required migration checks'], wire = localWire,
    version = slot === 'slide' ? '0.1.14' : '0.2.1' } = {}) {
    const { manifest, revision, tree } = dispatchSource(t, slot, version);
    const { name } = manifest;
    const tag = channel(version);
    const prerelease = tag !== 'latest';
    const { approved, request } = wire(version, tag, manifest, revision, name);
    const b = bundle(t, { revision, tree, archive: approved.archive, candidate: name });
    const baseline = read('docs/release-baseline.json');
    const upstreams = read('upstreams.json');
    for (const pkg of b.receipt.packages) {
        const slug = pkg.name.slice('@signalsafe/'.length);
        pkg.previous = { ...baseline[slug], gitHead: upstreams[slug] };
        if (pkg.name === name) {
            pkg.status = 'unpublished';
            b.artifacts.candidate = { [pkg.filename]: approved.archive };
        }
    }
    const repo = { full_name: b.context.repository };
    const labels = [{ name: prerelease ? 'release:' + tag : 'release:stable' }];
    b.context.event = 'workflow_dispatch';
    b.context.conclusion = 'success';
    b.context.approval = {
        actorId: '13615806', actor: 'owner', triggeringActor: 'owner', createdAt: new Date(Date.now() - 8000).toISOString(),
        pull: { number: 7, merged: true, merge_commit_sha: revision, base: { ref: 'main', repo }, head: { repo }, labels },
        jobs: [...jobs],
    };
    const policy = { repo: 'content-editors', candidate: name + '@' + version, revision, runId: b.context.runId, pull: 7,
        approval: prerelease ? 'prerelease' : 'production', required: jobs };
    return { ...b, policy, request, approved };
}
