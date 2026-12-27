import assert from 'node:assert/strict';
import test from 'node:test';
import {verifyPublished} from '../scripts/registry-evidence.mjs';
import {successor} from '../scripts/release-policy.mjs';
import {packages} from '../scripts/workspaces.mjs';
import {fixture} from './transfer-fixture.mjs';

test('Page and Slide cannot substitute each other’s source directory in a retained upload', async t => {
    const network = t.mock.method(globalThis, 'fetch', () => assert.fail('Unexpected network access'));
    const page = '@signalsafe/content-editor-react';
    const slide = '@signalsafe/slide-editor-react';
    for (const [name, sibling] of [[page, slide], [slide, page]]) {
        const repository = {
            type: 'git', url: 'git+https://github.com/' + successor.name + '.git', directory: packages.get(sibling).dir,
        };
        const {approved, request, data, file} = fixture('1.0.0', 'latest', {repository}, 'a'.repeat(40), name);
        data._attachments[file.slice(0, -4) + '.sigstore'] = {
            content_type: 'application/vnd.dev.sigstore.bundle.v0.3+json', data: '{}', length: 2,
        };
        request.body = Buffer.from(JSON.stringify(data));
        await assert.rejects(verifyPublished({approved, runId: '123'}, request, {}, '12345678-1234-4000-abcd-123456789012'),
            /Unexpected archive origin/);
    }
    assert.equal(network.mock.callCount(), 0);
});
