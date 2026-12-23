import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const sha = data => createHash('sha256').update(data).digest('hex');
const git = ref => execFileSync('/usr/bin/git', ['rev-parse', ref], { encoding: 'utf8' }).trim();
export const revision = git('HEAD');
const tree = git('HEAD^{tree}');

export function bundle(t) {
    const base = mkdtempSync(join(tmpdir(), 'content-editors-observe-'));
    t.after(() => rmSync(base, { recursive: true, force: true }));
    const directory = join(base, 'bundle');
    mkdirSync(directory);
    const context = {
        repository: 'SignalSafeSoftware/content-editors', repositoryID: '1504760319', ownerID: '274973613',
        revision, tree, runId: '12', runAttempt: '1', workflow: '.github/workflows/ci.yml', workflowID: '461705912',
        event: 'push', ref: 'refs/heads/main', conclusion: 'failure', artifacts: {},
    };
    const receipt = { revision, runId: '12', runAttempt: '1', publish: false, packages: [] };
    const scan = {
        project: 'SignalSafeSoftware_content-editors', scope: { branch: 'main' }, revision,
        revisionEvidence: { isMain: true, commit: { sha: revision } },
        task: { analysisId: 'scan', status: 'SUCCESS' }, analysisId: 'scan', qualityGate: { status: 'OK' },
        failures: ['open finding'], measures: { sca_count_any_issue: '1' }, dependencyRisks: [{ status: 'OPEN' }, { status: 'SAFE' }, { status: 'FIXED' }],
    };
    const archives = {};
    const artifacts = { archives };
    for (const slot of ['page', 'slide']) {
        const { name, version, dependencies } = JSON.parse(readFileSync('packages/' + slot + '/react/package.json'));
        const slug = name.slice('@signalsafe/'.length);
        const filename = 'signalsafe-' + slug + '-' + version + '.tgz';
        const content = 'test-' + slot;
        archives[filename] = content;
        const integrity = 'sha512-' + createHash('sha512').update(content).digest('base64');
        const page = receipt.packages[0];
        const requires = page ? [{ name: page.name, range: dependencies[page.name], resolved: page.version }] : [];
        receipt.packages.push({ name, version, status: 'occupied', tag: slug + '/v' + version, filename,
            integrity, sha256: sha(content), requires });
    }
    function seal() {
        artifacts.receipt = { 'rehearsal.json': JSON.stringify(receipt) };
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
