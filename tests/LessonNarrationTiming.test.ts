import { describe, expect, it } from 'vitest';
import { narrationTimingWarnings } from '@signalsafe/lesson-editor-react/narration';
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

it('narrates nested Bootstrap text in visual order while retaining timed callouts', async () => {
    const { slideNarration } = await import('@signalsafe/lesson-editor-react/narration');
    const segments = slideNarration(
        {
            id: 'slide',
            title: '',
            body: '',
            note: '',
            events: [],
            durationMs: 10000,
            transition: 'none',
        },
        {
            root: { props: {} },
            content: [
                { type: 'Card', props: { id: 'card' } },
                {
                    type: 'CardTitle',
                    props: {
                        id: 'title',
                        parentId: 'card',
                        text: 'Read &amp; learn',
                        format: 'html',
                        element: 'h5',
                    },
                },
                { type: 'CardBody', props: { id: 'body', parentId: 'card' } },
                { type: 'Badge', props: { id: 'badge', text: 'Last' } },
                {
                    type: 'Text',
                    props: {
                        id: 'text',
                        parentId: 'body',
                        text: '<strong>One</strong>&nbsp;two<br>three',
                        format: 'html',
                        element: 'p',
                    },
                },
                {
                    type: 'Callout',
                    props: {
                        id: 'callout',
                        text: 'Timed',
                        variant: 'info',
                        showAfterSeconds: 5,
                        hideAfterSeconds: 9,
                    },
                },
                {
                    type: 'CardLink',
                    props: {
                        id: 'link',
                        parentId: 'body',
                        text: 'Open',
                        href: 'https://example.test/long-destination',
                    },
                },
            ],
        }
    );
    expect(segments).toEqual([
        { id: 'intro', atMs: 0, text: 'Read & learn\n\nOne\u00a0two three\n\nOpen\n\nLast' },
        { id: 'callout', atMs: 5000, untilMs: 9000, text: 'Timed' },
    ]);
    expect(narrationTimingWarnings([segments[0]!], 3200)).toEqual([]);
    expect(narrationTimingWarnings([segments[0]!], 3199)).toHaveLength(1);
});

it('excludes hidden interaction answers from automatic narration', async () => {
    const { slideNarration } = await import('@signalsafe/lesson-editor-react/narration');
    const { createBootstrapBlock } = await import('@signalsafe/content-editor-react/bootstrapRegistry');
    const text = (id: string, parentId: string, prose: string) => ({
        type: 'Text' as const, props: { id, parentId, text: prose, format: 'plain' as const, element: 'p' as const },
    });
    const tabs = createBootstrapBlock('Tabs', 'tabs');
    const first = createBootstrapBlock('Tab', 'first', 'tabs');
    const second = createBootstrapBlock('Tab', 'second', 'tabs');
    const segments = slideNarration({ id: 'slide', title: '', body: '', note: '', events: [], durationMs: 10000, transition: 'none' }, {
        root: { props: {} }, content: [
            createBootstrapBlock('Reveal', 'answer'), text('secret', 'answer', 'Hidden answer'),
            createBootstrapBlock('Modal', 'modal'), text('dialog', 'modal', 'Hidden dialog'),
            tabs, first, text('visible', 'first', 'Visible panel'), second, text('inactive', 'second', 'Inactive answer'),
            createBootstrapBlock('Accordion', 'accordion'), createBootstrapBlock('AccordionItem', 'item', 'accordion'), text('collapsed', 'item', 'Collapsed answer'),
        ],
    });
    expect(segments).toEqual([{ id: 'intro', atMs: 0, text: 'Visible panel' }]);
});
