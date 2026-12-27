import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { packForConsumer } from '../../../../../scripts/release.mjs';
import { page, hostVersions } from './prepare-gallery-cohort.mjs';
import { metadata as contentRelease, retainedOverrides, verifyRetainedContent } from './verify-retained-content.mjs';
import { verifyInstalledArchive } from './verify-installed-archive.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const authorities = [path.join(root, 'package.json'), path.join(page, 'package.json'), path.resolve(root, '../../../yarn.lock')];
const before = await Promise.all(authorities.map(file => readFile(file)));
const manifest = JSON.parse(before[0].toString());
const temporary = await mkdtemp(path.join(tmpdir(), 'slide-editor-consumer-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function run(args, cwd) {
    return execFileSync(npm, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
}
try {
    const pack = cwd => {
        const [candidate] = JSON.parse(run(['pack', '--ignore-scripts', '--json', '--pack-destination', temporary], cwd));
        candidate.integrity = packForConsumer(temporary, candidate);
        return candidate;
    };
    const packed = pack(root);
    const archive = path.join(temporary, packed.filename);
    const packedPage = pack(page);
    const pageArchive = path.join(temporary, packedPage.filename);
    const dependencies = { [manifest.name]: archive };
    for (const name of ['react', 'react-dom', 'react-bootstrap', 'bootstrap', '@types/react', '@types/react-dom', 'typescript']) {
        dependencies[name] = hostVersions[name];
    }
    assert.equal(dependencies.react, '18.3.1');
    const profiles = [
        { label: 'React 18.3.1', versions: {} },
        { label: 'React 19.3.1', versions: { react: '19.3.1', 'react-dom': '19.3.1', '@types/react': '19.3.0', '@types/react-dom': '19.3.0' } },
    ];
    // Explicit peer roots stop npm selecting React DOM 19 for the older Puck tree on React 18.
    const registryPeers = { '@dnd-kit/react': '0.4.0', '@radix-ui/react-popover': '1.3.1', '@tanstack/react-virtual': '3.14.29', '@tiptap/react': '3.35.1', 'react-hotkeys-hook': '4.6.2' };
    const combinations = profiles.flatMap(profile => [contentRelease.version, pageArchive].map(content => ({ ...profile, content })));
    for (const profile of combinations) {
        const consumer = await mkdtemp(path.join(temporary, 'profile-'));
        const retained = profile.content === contentRelease.version;
        const peers = retained ? registryPeers : {};
        await writeFile(path.join(consumer, 'package.json'), JSON.stringify({
            type: 'module', private: true,
            overrides: retained ? retainedOverrides : undefined,
            dependencies: { ...dependencies, ...profile.versions, ...peers, [contentRelease.package]: profile.content },
        }));
        run(['install', '--ignore-scripts', '--prefer-offline', '--strict-peer-deps', '--engine-strict', '--no-fund'], consumer);
        run(['audit', '--include=dev', '--include=peer', '--include=optional', '--audit-level=info'], consumer);
        const installed = path.join(consumer, 'node_modules/@signalsafe/slide-editor-react');
        const members = await verifyInstalledArchive(archive, installed);
        const contentMembers = profile.content === pageArchive
            ? await verifyInstalledArchive(pageArchive, path.join(consumer, 'node_modules', contentRelease.package))
            : await verifyRetainedContent(consumer, manifest.dependencies[contentRelease.package]);
        const lock = JSON.parse(await readFile(path.join(consumer, 'package-lock.json'), 'utf8'));
        const paths = Object.keys(lock.packages);
        assert.equal(paths.filter(key => key.endsWith(`node_modules/${contentRelease.package}`)).length, 1, 'Expected one Page Editor installation');
        if (!retained) assert.ok(!paths.some(key => /node_modules\/(?:@puckeditor\/core|flat|@mdxeditor\/editor)$/.test(key)), 'Workspace slides must install without Puck, flat or MDXEditor');
        const fingerprints = JSON.parse(await readFile(path.join(installed, 'dist/source-manifest.json'), 'utf8'));
        for (const [name, expected] of Object.entries(fingerprints)) {
            assert.equal(createHash('sha256').update(await readFile(path.join(root, name))).digest('hex'), expected, `Fingerprint ${name}`);
        }
        for (const target of Object.values(manifest.exports)) {
            if (typeof target === 'string') await stat(path.join(installed, target));
            else {
                await stat(path.join(installed, target.import));
                await stat(path.join(installed, target.types));
            }
            assert.ok(packed.files.some(file => file.path === (typeof target === 'string' ? target : target.import).replace(/^\.\//, '')));
        }
        const specifiers = Object.keys(manifest.exports).filter(name => name !== './styles.css').map(name => manifest.name + name.slice(1));
        await writeFile(path.join(consumer, 'runtime.mjs'), specifiers.map(name => `await import(${JSON.stringify(name)});`).join('\n'));
        execFileSync(process.execPath, ['runtime.mjs'], { cwd: consumer, stdio: 'inherit' });
        const fixture = await readFile(path.join(root, 'tests/package/consumer.tsx'), 'utf8');
        await writeFile(path.join(consumer, 'consumer.tsx'), specifiers.map((name, i) => `import * as module${i} from ${JSON.stringify(name)}; void module${i};`).join('\n') + '\n' + fixture);
        await writeFile(path.join(consumer, 'tsconfig.json'), JSON.stringify({ compilerOptions: { strict: true, noEmit: true, skipLibCheck: false, target: 'ES2022', module: 'NodeNext', moduleResolution: 'NodeNext', jsx: 'react-jsx', types: ['react', 'react-dom'] }, include: ['consumer.tsx'] }));
        const compiler = JSON.parse(await readFile(path.join(consumer, 'node_modules/typescript/package.json'), 'utf8'));
        execFileSync(process.execPath, [path.join(consumer, 'node_modules/typescript', compiler.bin.tsc), '-p', 'tsconfig.json'], { cwd: consumer, stdio: 'inherit' });
        console.log(`Verified all ${members} Slide and ${contentMembers} Content installed archive members. ${profile.content === pageArchive ? 'Local Page archive' : 'Sealed registry release'} (${profile.label})`);
        console.log(`Verified normal installed archive ${packed.filename} (${profile.label}): ${specifiers.length} runtime/type subpaths, CSS, fingerprints and narrow controller composition.`);
    }
    for (const [index, file] of authorities.entries()) assert.ok(before[index].equals(await readFile(file)), `${file} changed during package verification`);
    // Retain only the exact bytes exercised by the consumers for the local rehearsal.
    if (process.env.EDITOR_EVIDENCE) {
        const candidates = {};
        const directory = process.env.EDITOR_EVIDENCE + '.archives';
        await mkdir(directory, { mode: 0o700 });
        for (const { name, filename, integrity } of [packedPage, packed]) {
            const file = path.join(temporary, filename);
            const bytes = await readFile(file);
            assert.equal('sha512-' + createHash('sha512').update(bytes).digest('base64'), integrity);
            await writeFile(path.join(directory, filename), bytes, { flag: 'wx' });
            candidates[name] = { filename, integrity, sha256: createHash('sha256').update(bytes).digest('hex') };
        }
        const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
        const { GITHUB_RUN_ID: runId, GITHUB_RUN_ATTEMPT: runAttempt } = process.env;
        await writeFile(process.env.EDITOR_EVIDENCE, JSON.stringify({ revision, runId, runAttempt, candidates }), { flag: 'wx' });
    }
} finally {
    await rm(temporary, { recursive: true, force: true });
}
