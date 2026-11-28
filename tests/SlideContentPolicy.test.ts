import { expect, it } from 'vitest';
import { slideContentPolicy, slideActions } from '../src/slideContentPolicy';
import { createSlideDocument, validateSlideContent } from '../src/slideDocument';

it('extends reusable content with slide components and retains slide-owned document validation', () => {
    expect(slideContentPolicy.allows('Callout')).toBe(true);
    expect(slideContentPolicy.allows('Simulator')).toBe(false);
    expect(slideContentPolicy.canContain('Column','Callout')).toBe(true);
    expect(slideActions).toContain('next-slide');
    const lesson = createSlideDocument();
    const content = Object.values(lesson.content)[0];
    if (!content) throw new Error('Missing saved slide');
    expect(validateSlideContent(content).success).toBe(true);
    expect(validateSlideContent({...content, content:[{type:'Callout',props:{id:'callout',text:'Timed',parentId:'missing',showAfterSeconds:0,hideAfterSeconds:5}}]}).success).toBe(false);
});

it('offers a complete, nonduplicated palette while keeping application chrome advanced', async () => {
    const { slidePaletteGroups, advancedSlidePaletteGroups } = await import('../src/slideContentPolicy');
    const { BOOTSTRAP_BLOCK_TYPES } = await import('@signalsafe/content-editor-react/bootstrapRegistry');
    const primary = slidePaletteGroups.flatMap(group => group.types);
    const advanced = advancedSlidePaletteGroups.flatMap(group => group.types);
    expect(primary).toContain('PracticeSelect');
    expect(primary).toContain('Card');
    expect(primary).not.toContain('Offcanvas');
    expect(advanced).toContain('Offcanvas');
    expect(advanced).toContain('Toast');
    expect(new Set([...primary, ...advanced]).size).toBe(primary.length + advanced.length);
    expect([...primary, ...advanced].sort()).toEqual([...BOOTSTRAP_BLOCK_TYPES].sort());
    expect(slideContentPolicy.canContain(undefined, 'Tab')).toBe(false);
    expect(slideContentPolicy.canContain('Tabs', 'Tab')).toBe(true);
    expect(slideContentPolicy.canContain('Tabs', 'Card')).toBe(false);
});
