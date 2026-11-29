import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('./dist/', import.meta.url));
const html = await readFile(path.join(root, 'index.html'), 'utf8');
assert.match(html, /<title>Slide editor<\/title>/);
assert.match(html, /name="viewport"/);
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    assert.ok(match[1].startsWith('./'), `Nonportable asset URL: ${match[1]}`);
    const asset = path.resolve(root, match[1]);
    assert.ok(asset.startsWith(root));
    assert.ok((await stat(asset)).isFile());
}
for (const font of ['bootstrap-icons.woff2', 'bootstrap-icons.woff']) assert.ok((await stat(path.join(root, 'fonts', font))).isFile());
console.log('Standalone slide demo assets verified.');
