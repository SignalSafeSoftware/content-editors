import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export async function checkGalleryBuild(directory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')) {
const root = path.join(directory, 'dist');
const manifest = JSON.parse(await readFile(path.join(directory, 'vendor-manifest.json'), 'utf8'));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
assert.match(html, /<title>Slide editor<\/title>/);
assert.match(html, /name="viewport"/);
async function localReference(owner, reference) {
    const pathname = reference.split(/[?#]/, 1)[0];
    const asset = path.resolve(path.dirname(owner), pathname);
    assert.ok(asset.startsWith(root + path.sep), `Asset escapes gallery: ${reference}`);
    assert.ok((await stat(asset)).isFile(), `Missing referenced asset: ${reference}`);
}
await Promise.all(Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), async (match) => {
    assert.ok(match[1].startsWith('./'), `Nonportable asset URL: ${match[1]}`);
    await localReference(path.join(root, 'index.html'), match[1]);
}));
await Promise.all(Object.entries(manifest.sha256).map(async ([name, expected]) => {
    await Promise.all(['public', 'dist'].map(async (location) => {
        const bytes = await readFile(path.join(directory, location, name));
        assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, `${location}/${name} vendor integrity`);
    }));
    if (name.endsWith('.css')) {
        const filename = path.join(root, name);
        const css = await readFile(filename, 'utf8');
        await Promise.all(Array.from(css.matchAll(/url\(\s*['"]?([^)'"\s]+)['"]?\s*\)/g), async (match) => {
            if (!match[1].startsWith('data:') && !/^https?:/.test(match[1])) await localReference(filename, match[1]);
        }));
    }
}));
for (const license of ['THEME-LICENSE.txt', 'BOOTSTRAP-ICONS-LICENSE', 'EDITOR-LICENSE.txt', 'jsoneditor/LICENSE', 'jsoneditor/ace/LICENSE']) {
    assert.ok(Object.hasOwn(manifest.sha256, license), `Untracked license: ${license}`);
}
console.log(`Standalone slide demo verified: ${Object.keys(manifest.sha256).length} vendor assets and transitive CSS references.`);

}
await checkGalleryBuild();
