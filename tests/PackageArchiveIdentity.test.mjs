// @vitest-environment node
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, it } from 'vitest';
import { verifyInstalledArchive } from './package/verify-installed-archive.mjs';

async function fixture(run) {
    const root = await mkdtemp(path.join(tmpdir(), 'slide-archive-identity-'));
    try {
        const source = path.join(root, 'source');
        const installed = path.join(root, 'installed');
        await mkdir(path.join(source, 'package'), { recursive: true });
        await writeFile(path.join(source, 'package/package.json'), '{"name":"archive-fixture","version":"1.0.0"}');
        await writeFile(path.join(source, 'package/README.md'), 'Approved package documentation.');
        await cp(path.join(source, 'package'), installed, { recursive: true });
        const archive = path.join(root, 'package.tar');
        execFileSync('tar', ['-cf', archive, '-C', source, 'package/package.json', 'package/README.md']);
        await run({ root, source, installed, archive });
    } finally {
        await rm(root, { recursive: true, force: true });
    }
}

it('verifies every installed member and rejects changed package bytes', async () => {
    await fixture(async ({ installed, archive }) => {
        await expect(verifyInstalledArchive(archive, installed)).resolves.toBe(2);
        await writeFile(path.join(installed, 'README.md'), 'Changed after installation.');
        await expect(verifyInstalledArchive(archive, installed)).rejects.toThrow('Installed archive bytes differ: package/README.md');
    });
});

it('rejects duplicate or foreign archive members and links rather than treating them as installed files', async () => {
    await fixture(async ({ root, source, installed, archive }) => {
        execFileSync('tar', ['-rf', archive, '-C', source, 'package/package.json']);
        await expect(verifyInstalledArchive(archive, installed)).rejects.toThrow('Duplicate archive members');
        await writeFile(path.join(source, 'foreign.txt'), 'Outside package namespace.');
        execFileSync('tar', ['-cf', archive, '-C', source, 'foreign.txt']);
        await expect(verifyInstalledArchive(archive, installed)).rejects.toThrow('Unsafe archive member');
        await symlink('README.md', path.join(source, 'package/linked'));
        execFileSync('tar', ['-cf', archive, '-C', source, 'package']);
        await expect(verifyInstalledArchive(archive, installed)).rejects.toThrow('Archive links and special files are forbidden');
        const linked = path.join(root, 'source-link');
        await symlink(installed, linked);
        await expect(verifyInstalledArchive(archive, linked)).rejects.toThrow('Package must be installed, not source-linked');
    });
});
