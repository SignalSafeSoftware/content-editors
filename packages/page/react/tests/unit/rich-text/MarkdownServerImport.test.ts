// @vitest-environment node
import { expect, it } from 'vitest';

it('loads the public editor entry without requiring browser syntax-highlighting globals', async () => {
    const { MarkdownEditor } = await import('@signalsafe/content-editor-react/MarkdownEditor');
    expect(typeof MarkdownEditor).toBe('function');
});
