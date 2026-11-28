import { expect, it } from 'vitest';
import { LESSON_VIEWPORTS, viewportId, viewportWidth } from '../src/ResponsiveViewport';
it.each(LESSON_VIEWPORTS)('restores the saved pixel width for $label using its original dropdown identifier', preset => {
    expect(viewportId(preset.width ?? null)).toBe(preset.id);
    expect(viewportWidth(viewportId(preset.width ?? null))).toBe(preset.width);
});

it('retains supported custom widths while rejecting unusable numeric drafts', () => {
    expect(viewportId(713)).toBe('713');expect(viewportWidth('713')).toBe(713);
    expect(viewportWidth('239')).toBeUndefined();expect(viewportWidth('7681')).toBeUndefined();
    expect(viewportWidth('300.5')).toBeUndefined();
});
