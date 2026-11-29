import { expect, it } from 'vitest';
import { mkdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { checkBoundaries } from '../scripts/check-boundaries.mjs';
it('rejects application dependencies, imports and persisted host identities', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'slide-boundary-'));
    try {
        await mkdir(path.join(root, 'src/nested'), { recursive: true });
        await writeFile(path.join(root, 'package.json'), JSON.stringify({ dependencies: { react: '18.3.1' } }));
        await writeFile(path.join(root, 'src/nested/safe.ts'), 'export const value = 1;');
        await checkBoundaries(root);
        for (const text of ["import x from '@shared/lesson';", "const key = 'draft_id';"]) {
            await writeFile(path.join(root, 'src/nested/safe.ts'), text);
            await expect(checkBoundaries(root)).rejects.toThrow();
        }
        await writeFile(path.join(root, 'package.json'), JSON.stringify({ dependencies: { '@signalsafe/simulator-react': '1.0.0' } }));
        await expect(checkBoundaries(root)).rejects.toThrow('Domain dependency');
    } finally { await rm(root, { recursive: true, force: true }); }
});
