// @vitest-environment node
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';
import { build } from 'vite';
import galleryConfig from '../showcase/tooling/vite.config';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src');
const output = path.join(root, 'dist');
const portable = (filename) => filename.split(path.sep).join('/');

async function filesIn(directory) {
    const entries = await readdir(directory, { recursive: true, withFileTypes: true });
    return entries
        .filter((entry) => entry.isFile())
        .map((entry) =>
            portable(path.relative(directory, path.join(entry.parentPath, entry.name))),
        );
}

function relativeModules(filename, text) {
    const references = [];
    const tree = ts.createSourceFile(filename, text, ts.ScriptTarget.Latest, true);
    const visit = (node) => {
        if (
            (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
            node.moduleSpecifier &&
            ts.isStringLiteral(node.moduleSpecifier)
        ) {
            references.push(node.moduleSpecifier.text);
        } else if (
            ts.isImportTypeNode(node) &&
            ts.isLiteralTypeNode(node.argument) &&
            ts.isStringLiteral(node.argument.literal)
        ) {
            references.push(node.argument.literal.text);
        } else if (
            ts.isCallExpression(node) &&
            node.expression.kind === ts.SyntaxKind.ImportKeyword &&
            node.arguments[0] &&
            ts.isStringLiteral(node.arguments[0])
        ) {
            references.push(node.arguments[0].text);
        }
        ts.forEachChild(node, visit);
    };
    visit(tree);
    return references.filter((reference) => reference.startsWith('.'));
}

it('builds the complete portable package, removes obsolete output and fingerprints its actual authorities', async () => {
    const obsolete = path.join(output, '__obsolete_build_test__.js');
    await mkdir(output, { recursive: true });
    await writeFile(obsolete, 'This stale artifact must not survive a clean build.');
    try {
        // Exercise the actual owning build under Vitest V8, including the real strict compiler.
        const { buildPackage } = await import('../scripts/build.mjs');
        await buildPackage();
        await expect(access(obsolete)).rejects.toMatchObject({ code: 'ENOENT' });
        const sources = await filesIn(source);
        const emitted = await filesIn(output);
        const expected = sources.flatMap((filename) =>
            /\.tsx?$/.test(filename) && !filename.endsWith(".d.ts")
                ? [filename.replace(/\.tsx?$/, '.js'), filename.replace(/\.tsx?$/, '.d.ts')]
                : [filename],
        );
        expect(new Set(emitted)).toEqual(new Set([...expected, 'source-manifest.json']));
        await Promise.all(
            sources
                .filter((filename) => !/\.tsx?$/.test(filename) || filename.endsWith(".d.ts"))
                .map(async (filename) => {
                    expect(await readFile(path.join(output, filename))).toEqual(
                        await readFile(path.join(source, filename)),
                    );
                }),
        );
        const manifest = JSON.parse(
            await readFile(path.join(output, 'source-manifest.json'), 'utf8'),
        );
        const authorities = [
            ...sources.map((filename) => `src/${filename}`),
            'package.json',
            'tsconfig.json',
            'scripts/build.mjs',
        ];
        expect(new Set(Object.keys(manifest))).toEqual(new Set(authorities));
        await Promise.all(
            authorities.map(async (filename) => {
                const actual = createHash('sha256')
                    .update(await readFile(path.join(root, filename)))
                    .digest('hex');
                expect(manifest[filename], filename).toBe(actual);
            }),
        );
        await Promise.all(
            emitted
                .filter((filename) => /\.(?:js|ts)$/.test(filename))
                .map(async (filename) => {
                    const target = path.join(output, filename);
                    const references = relativeModules(filename, await readFile(target, 'utf8'));
                    await Promise.all(
                        references.map(async (reference) => {
                            expect(['.js', '.css', '.json'], `${filename}: ${reference}`).toContain(
                                path.extname(reference),
                            );
                            await expect(
                                access(path.resolve(path.dirname(target), reference)),
                            ).resolves.toBeUndefined();
                        }),
                    );
                }),
        );
    } finally {
        await rm(obsolete, { force: true });
    }
}, 60000);

it('builds nested source and assets without requiring a flat package layout', async () => {
    const fixture = await mkdtemp(path.join(tmpdir(), 'slide-build-'));
    try {
        await mkdir(path.join(fixture, 'src/nested'), { recursive: true });
        await mkdir(path.join(fixture, 'scripts'));
        await writeFile(path.join(fixture, 'src/main.ts'), "import './styles.css'; export { value } from './nested/value';");
        await writeFile(path.join(fixture, 'src/nested/value.ts'), 'export const value = 1;');
        await writeFile(path.join(fixture, 'src/styles.d.ts'), "declare module '*.css' {}");
        await writeFile(path.join(fixture, 'src/styles.css'), 'p { color: inherit; }');
        await writeFile(path.join(fixture, 'package.json'), '{"type":"module"}');
        await writeFile(path.join(fixture, 'scripts/build.mjs'), '// fixture build authority');
        await writeFile(path.join(fixture, 'tsconfig.json'), JSON.stringify({ compilerOptions: {
            target: 'ES2022', module: 'ESNext', moduleResolution: 'bundler', strict: true,
            declaration: true, emitDeclarationOnly: true, outDir: 'dist', rootDir: 'src', types: [],
        }, include: ['src/**/*.ts'] }));
        const { buildPackage } = await import('../scripts/build.mjs');
        await buildPackage(fixture);
        expect(await readFile(path.join(fixture, 'dist/main.js'), 'utf8')).toContain("'./nested/value.js'");
        expect(await readFile(path.join(fixture, 'dist/main.js'), 'utf8')).toContain("'./styles.css'");
        expect(await readFile(path.join(fixture, 'dist/nested/value.d.ts'), 'utf8')).toContain('value');
    } finally { await rm(fixture, { recursive: true, force: true }); }
});

it('rejects hidden compiler authority overrides before replacing build artifacts', async () => {
    const { buildPackage } = await import('../scripts/build.mjs');
    vi.stubEnv('SLIDE_EDITOR_TSCONFIG', 'alternate.json');
    try { await expect(buildPackage()).rejects.toThrow('Compiler overrides are unsupported'); }
    finally { vi.unstubAllEnvs(); }
    process.argv.push('--tsconfig=alternate.json');
    try { await expect(buildPackage()).rejects.toThrow('Compiler overrides are unsupported'); }
    finally { process.argv.pop(); }
});

const directory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../showcase');
let checkGalleryBuild;
let fixture;
let manifest;
const html = '<title>Slide editor</title><meta name="viewport" content="width=device-width"><link href="./theme.css?version=1"><script src="./main.js#entry"></script>';

beforeAll(async () => {
    expect(path.resolve(galleryConfig.root)).toBe(directory);
    expect(galleryConfig.base).toBe('./');
    await import('../scripts/build.mjs');
    await build({ ...galleryConfig, configFile: false, logLevel: 'error' });
    ({ checkGalleryBuild } = await import('../showcase/tooling/check-build.mjs'));
    fixture = await mkdtemp(path.join(tmpdir(), 'slide-gallery-build-'));
    await mkdir(path.join(fixture, 'public/jsoneditor'), { recursive: true });
    await mkdir(path.join(fixture, 'dist/jsoneditor'), { recursive: true });
    const assets = {
        'main.js': 'document.title = "Slide editor";',
        'theme.css': 'body{background:url(./asset.svg?version=1)} i{background:url(data:image/svg+xml,x)} a{background:url(https://example.com/external.svg)}',
        'asset.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>',
        'THEME-LICENSE.txt': 'theme license',
        'BOOTSTRAP-ICONS-LICENSE': 'icons license',
        'EDITOR-LICENSE.txt': 'editor license',
        'jsoneditor/LICENSE': 'JSON editor license',
    };
    manifest = { sha256: Object.fromEntries(Object.entries(assets).map(([name, value]) => [name, createHash('sha256').update(value).digest('hex')])) };
    await writeFile(path.join(fixture, 'vendor-manifest.json'), JSON.stringify(manifest));
    await writeFile(path.join(fixture, 'dist/index.html'), html);
    await Promise.all(Object.entries(assets).flatMap(([name, value]) => ['public', 'dist'].map(location => writeFile(path.join(fixture, location, name), value))));
}, 90000);
afterAll(async () => { if (fixture) await rm(fixture, { recursive: true, force: true }); });

it('verifies the real standalone build and portable CSS dependencies without inspecting external data URLs', async () => {
    await expect(checkGalleryBuild()).resolves.toBeUndefined();
    await expect(checkGalleryBuild(fixture)).resolves.toBeUndefined();
    expect(await readFile(path.join(directory, 'dist/index.html'), 'utf8')).toContain('<title>Slide editor</title>');
});

it.each([
    ['<title>Other</title><meta name="viewport">', /Slide editor/],
    ['<title>Slide editor</title>', /viewport/],
    [html.replace('./main.js#entry', 'https://example.com/main.js'), /Nonportable asset URL/],
    [html.replace('./main.js#entry', './../escape.js'), /Asset escapes gallery/],
    [html.replace('./main.js#entry', './absent.js'), /ENOENT/],
    [html.replace('./main.js#entry', './jsoneditor'), /Missing referenced asset/],
])('rejects an invalid gallery HTML asset contract: %s', async (invalid, diagnostic) => {
    await writeFile(path.join(fixture, 'dist/index.html'), invalid);
    try { await expect(checkGalleryBuild(fixture)).rejects.toThrow(diagnostic); }
    finally { await writeFile(path.join(fixture, 'dist/index.html'), html); }
});

it('rejects changed vendor bytes and an untracked required license', async () => {
    const asset = path.join(fixture, 'dist/main.js');
    const original = await readFile(asset);
    await writeFile(asset, 'modified vendor bytes');
    try { await expect(checkGalleryBuild(fixture)).rejects.toThrow('vendor integrity'); }
    finally { await writeFile(asset, original); }
    const { 'EDITOR-LICENSE.txt': ignored, ...remaining } = manifest.sha256;
    expect(ignored).toEqual(expect.any(String));
    await writeFile(path.join(fixture, 'vendor-manifest.json'), JSON.stringify({ sha256: remaining }));
    try { await expect(checkGalleryBuild(fixture)).rejects.toThrow('Untracked license: EDITOR-LICENSE.txt'); }
    finally { await writeFile(path.join(fixture, 'vendor-manifest.json'), JSON.stringify(manifest)); }
});
