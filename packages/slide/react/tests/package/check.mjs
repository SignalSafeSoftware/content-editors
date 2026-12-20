import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyInstalledArchive } from './verify-installed-archive.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const contentFixture = path.join(root, 'tests/fixtures/content-editor-security-candidate');
const contentRelease = JSON.parse(await readFile(path.join(contentFixture, 'provenance.json'), 'utf8'));
const contentArchive = path.join(contentFixture, contentRelease.archive);
assert.equal(createHash('sha256').update(await readFile(contentArchive)).digest('hex'), contentRelease.sha256, 'Approved Content release identity');
const temporary = await mkdtemp(path.join(tmpdir(), 'slide-editor-consumer-'));
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function run(args, cwd) {
    return execFileSync(npm, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
}
try {
    const packed = JSON.parse(run(['pack', '--ignore-scripts', '--json', '--pack-destination', temporary], root))[0];
    const archive = path.join(temporary, packed.filename);
    const lock = JSON.parse(await readFile(path.join(root, 'package-lock.json'), 'utf8'));
    assert.equal(lock.packages[`node_modules/${contentRelease.package}`].version, contentRelease.version);
    assert.equal(lock.packages[`node_modules/${contentRelease.package}`].integrity, `sha512-${createHash('sha512').update(await readFile(contentArchive)).digest('base64')}`);
    const peers = ['react', 'react-dom', 'react-bootstrap', 'bootstrap', '@types/react', '@types/react-dom', 'typescript', '@signalsafe/content-editor-react'];
    const dependencies = Object.fromEntries(peers.map(name => [name, lock.packages[`node_modules/${name}`].version]));
    dependencies[manifest.name] = archive;
    const profiles = [
        { label: 'React 18.3.1', versions: {} },
        { label: 'React 19.3.1', versions: { react: '19.3.1', 'react-dom': '19.3.1', '@types/react': '19.3.0', '@types/react-dom': '19.3.0' } },
    ];
    for (const profile of profiles) {
        const consumer = await mkdtemp(path.join(temporary, 'profile-'));
        await writeFile(path.join(consumer, 'package.json'), JSON.stringify({ type: 'module', private: true, dependencies: { ...dependencies, ...profile.versions } }));
        run(['install', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund'], consumer);
        const installed = path.join(consumer, 'node_modules/@signalsafe/slide-editor-react');
        const members = await verifyInstalledArchive(archive, installed);
        const contentMembers = await verifyInstalledArchive(contentArchive, path.join(consumer, 'node_modules', contentRelease.package));
        assert.equal(contentMembers, contentRelease.memberCount, 'Approved Content member count');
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
        console.log(`Verified all ${members} Slide and ${contentMembers} Content installed archive members. Content ${dependencies['@signalsafe/content-editor-react']} resolved from its normal registry dependency. (${profile.label})`);
        console.log(`Verified normal installed archive ${packed.filename} (${profile.label}): ${specifiers.length} runtime/type subpaths, CSS, fingerprints and narrow controller composition.`);
    }
} finally {
    await rm(temporary, { recursive: true, force: true });
}
