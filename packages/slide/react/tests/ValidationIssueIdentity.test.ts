import { expect, it } from 'vitest';
import type { ZodIssue } from 'zod';
import { validationIssueRows } from '@signalsafe/slide-editor-react/validationIssueRows';

it('retains diagnostic identities through insertions and distinguishes identical repeated messages', () => {
    const original: ZodIssue = {
        code: 'custom',
        path: ['content', 'slide', 'text'],
        message: 'Invalid text',
    };
    const inserted: ZodIssue = { code: 'custom', path: ['lesson'], message: 'Invalid lesson' };
    const rows = validationIssueRows([original, { ...original }, inserted]);
    expect(new Set(rows.map((row) => row.key)).size).toBe(3);
    expect(validationIssueRows([inserted, original])[1]?.key).toBe(rows[0]?.key);
    expect(
        validationIssueRows([{ ...original, path: ['content', 'another', 'text'] }])[0]?.key,
    ).not.toBe(rows[0]?.key);
    expect(validationIssueRows([])).toEqual([]);
});
