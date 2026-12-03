import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export async function checkBoundaries(root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')) {
const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
for (const name of Object.keys(manifest.dependencies)) assert.ok(!/lesson|learning|simulator/.test(name), `Domain dependency: ${name}`);
const entries = await readdir(path.join(root, 'src'), { recursive: true, withFileTypes: true });
await Promise.all(entries.filter(entry => entry.isFile()).map(async entry => {
 const file = path.join(entry.parentPath, entry.name);
 const text = await readFile(file, 'utf8');
 assert.ok(!/from ['"][^'"]*(?:@shared|lesson-editor-react|learning-|simulator-|contracts\/|DeliveryPlus)/.test(text), `Domain import: ${file}`);
 assert.ok(!/deliveryplus-slides|staff-release|staff-draft|draft_id|localStorage/.test(text), `Domain contract: ${file}`);
}));
console.log('Portable slide editor ownership boundaries passed.');

}
await checkBoundaries();
