import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lstat, readFile } from 'node:fs/promises';
import path from 'node:path';

/** Compare the normal installed package against every member of its approved archive. */
export async function verifyInstalledArchive(archive, installed) {
    assert.ok(!(await lstat(installed)).isSymbolicLink(), 'Package must be installed, not source-linked');
    const tar = args => execFileSync('tar', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const members = tar(['-tf', archive]).trim().split('\n');
    assert.equal(new Set(members).size, members.length, 'Duplicate archive members');
    for (const member of members) {
        assert.ok(member.startsWith('package/') && !member.includes('..') && !member.includes('\\'), `Unsafe archive member: ${member}`);
    }
    for (const member of tar(['-tvf', archive]).trim().split('\n')) assert.ok(member.startsWith('-') || member.startsWith('d'), 'Archive links and special files are forbidden');
    for (const member of members.filter(name => !name.endsWith('/'))) {
        const expected = execFileSync('tar', ['-xOf', archive, member], { maxBuffer: 64 * 1024 * 1024 });
        const actual = await readFile(path.join(installed, member.slice('package/'.length)));
        assert.ok(expected.equals(actual), `Installed archive bytes differ: ${member}`);
    }
    return members.length;
}
