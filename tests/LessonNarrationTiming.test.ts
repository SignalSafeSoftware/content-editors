import { describe, expect, it } from 'vitest';
import { narrationTimingWarnings } from '@signalsafe/slide-editor-react/narration';
const text = (words: number) => Array.from({ length: words }, () => 'word').join(' ');
describe('narration timing warnings', () => {
    it('accepts speech that finishes exactly within its timing', () => {
        expect(
            narrationTimingWarnings(
                [
                    { id: 'intro', atMs: 0, text: text(10) },
                    { id: 'callout', atMs: 6000, untilMs: 10000, text: text(10) },
                ],
                10000
            )
        ).toEqual([]);
    });
    it('warns for long callouts and the total slide duration', () => {
        const warnings = narrationTimingWarnings(
            [{ id: 'callout', atMs: 6000, untilMs: 13000, text: text(60) }],
            16000
        );
        expect(warnings).toHaveLength(2);
        expect(warnings[0]).toContain('about 24 seconds');
        expect(warnings[1]).toContain('around 30 seconds');
    });
    it('accounts for speech queued before a callout', () => {
        expect(
            narrationTimingWarnings(
                [
                    { id: 'intro', atMs: 0, text: text(25) },
                    { id: 'callout', atMs: 6000, untilMs: 13000, text: text(10) },
                ],
                16000
            )
        ).toHaveLength(1);
    });
    it('ignores empty text and Markdown link destinations', () => {
        expect(
            narrationTimingWarnings(
                [
                    {
                        id: 'intro',
                        atMs: 0,
                        text: '# [Read](https://example.test/a-long-url) **this**',
                    },
                    { id: 'empty', atMs: 0, text: ' ' },
                ],
                800
            )
        ).toEqual([]);
    });
});

it('reads nested columns in visual tree order rather than insertion order', async () => {
    const { orderedSlideBlocks } = await import('@signalsafe/content-editor-react/layout');
    const blocks = [
        { props: { id: 'row' } },
        { props: { id: 'left', parentId: 'row' } },
        { props: { id: 'right', parentId: 'row' } },
        { props: { id: 'second', parentId: 'right' } },
        { props: { id: 'first', parentId: 'left' } },
    ];
    expect(orderedSlideBlocks(blocks).map((block) => block.props.id)).toEqual([
        'row',
        'left',
        'first',
        'right',
        'second',
    ]);
});
it('does not restart an expired narration segment after seeking beyond its visibility window', async () => {
    const { narrationStart } = await import('../src/narration');
    const segments = [{ id: 'intro', atMs: 0, text: 'Introduction' }, { id: 'expired', atMs: 1000, untilMs: 2000, text: 'Temporary' }, { id: 'future', atMs: 5000, text: 'Next' }];
    expect(narrationStart(segments, 3000)).toBe(0);
});
