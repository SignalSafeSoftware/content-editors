import { checkBuildPaths, checkNpmMatcher, matcherOverride } from '../../../../scripts/check-paths.mjs';
import { packForConsumer } from '../../../../scripts/release.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync, rmSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Exercise a normal installed archive, with no source aliases or links to this checkout. */
export function checkPackage() {
    const root = fileURLToPath(new URL('../', import.meta.url));
    const destination = realpathSync(mkdtempSync(path.join(tmpdir(), 'content-package-consumer-')));
    try {
        const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
        const run = (command, args, cwd = destination) => execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
        const [archive] = JSON.parse(run('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', destination], root));
        const packedFiles = new Set(archive.files.map(file => file.path));
        const modules = Object.entries(pkg.exports).filter(([,target]) => typeof target !== 'string');
        for (const target of Object.values(pkg.exports)) {
            for (const filename of typeof target === 'string' ? [target] : [target.types, target.import]) assert(packedFiles.has(filename.slice(2)), `Missing export target ${filename}`);
        }
        archive.integrity = packForConsumer(destination, archive);
        // Pin the consumer peers and tools to the versions installed from the workspace lock.
        const pins = [
            ...Object.keys(pkg.peerDependencies), 'typescript', 'vite', '@types/react', '@types/react-dom', '@types/node',
        ];
        const dependencies = Object.fromEntries(pins.map(name => [
            name, JSON.parse(readFileSync(path.join(root, 'node_modules', name, 'package.json'), 'utf8')).version,
        ]));
        const consumer = { private: true, overrides: matcherOverride, type: 'module', dependencies: { ...dependencies, [pkg.name]: `file:${path.join(destination, archive.filename)}` } };
        writeFileSync(path.join(destination, 'package.json'), JSON.stringify(consumer));
        const flags = ['--ignore-scripts', '--strict-peer-deps', '--engine-strict', '--no-fund'];
        run('npm', ['install', '--package-lock-only', ...flags]);
        const lock = JSON.parse(readFileSync(path.join(destination, 'package-lock.json'), 'utf8'));
        checkNpmMatcher(lock.packages);
        assert.equal(lock.packages[`node_modules/${pkg.name}`].integrity, archive.integrity);
        for (const [location, entry] of Object.entries(lock.packages)) {
            assert.doesNotMatch(location, /node_modules\/(?:@puckeditor\/[^/]+|flat)$/, 'Unexpected editor dependency');
            assert.doesNotMatch(entry.name ?? '', /^(?:@puckeditor\/|flat$)/, 'Unexpected editor alias');
        }
        run('npm', ['ci', ...flags]);
        run('npm', ['audit', '--audit-level=info', '--include=dev', '--include=optional', '--include=peer']);
        assert.equal(realpathSync(path.join(destination, 'node_modules', pkg.name)), path.join(destination, 'node_modules', pkg.name));
        const imports = modules.map(([specifier], index) => `import * as module${index} from '${pkg.name}${specifier.slice(1)}';\nconsole.log(Object.keys(module${index}));`).join('\n');
        writeFileSync(path.join(destination, 'consumer.tsx'), `${imports}\nimport '${pkg.name}/styles.css';\nimport '${pkg.name}/JsonEditor.css';\nimport {createBootstrapBlock} from '${pkg.name}/bootstrapRegistry';\nimport {BootstrapBlockRenderer} from '${pkg.name}/BootstrapBlockRenderer';\nimport type {ContentWorkspaceTab} from '${pkg.name}/ContentAuthoringWorkspace';\nconst tab: ContentWorkspaceTab = 'Canvas';\nconsole.log(tab, <BootstrapBlockRenderer block={createBootstrapBlock('Text','packed-text')}/>);\n`);
        writeFileSync(path.join(destination, 'index.html'), '<html><head></head><body><script type="module" src="./consumer.tsx"></script></body></html>');
        writeFileSync(path.join(destination, 'tsconfig.json'), JSON.stringify({ compilerOptions: { strict: true, exactOptionalPropertyTypes: true, noEmit: true, jsx: 'react-jsx', module: 'ESNext', target: 'ES2022', moduleResolution: 'bundler', skipLibCheck: true, types: ['vite/client','node'] }, include: ['consumer.tsx'] }));
        copyFileSync(new URL('./consumer.vite.mjs', import.meta.url), path.join(destination, 'vite.config.mjs'));
        const compilerRoot = path.join(destination, 'node_modules/typescript');
        const compiler = JSON.parse(readFileSync(path.join(compilerRoot, 'package.json'), 'utf8'));
        run(process.execPath, [path.resolve(compilerRoot, compiler.bin.tsc), '-p', destination]);
        checkBuildPaths(destination);
        run(process.execPath, [path.join(destination, 'node_modules/vite/bin/vite.js'), 'build']);
        console.log(`Installed archive verified: ${modules.length} JavaScript/declaration subpaths and 2 CSS exports.`);
        return { name: archive.filename, modules: modules.length, integrity: archive.integrity };
    } finally { rmSync(destination, { recursive: true, force: true }); }
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) checkPackage();
