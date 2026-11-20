import { useState } from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { LessonSlidePreview } from '@signalsafe/lesson-editor-react/PuckSlideEditor';
import {
    createBootstrapBlock,
    BOOTSTRAP_BLOCK_TYPES,
    type BootstrapBlockType,
} from '@signalsafe/lesson-editor-react/bootstrapRegistry';
import type { PuckSlideContentInput } from '@signalsafe/lesson-editor-react/contracts/types.gen';
import { LessonDocumentEditor } from '@signalsafe/lesson-editor-react/LessonDocumentEditor';
import { createSlideDocument, slideDocumentSchema } from '@signalsafe/lesson-editor-react/slideDocument';
vi.hoisted(() => {
    vi.stubGlobal(
        'ResizeObserver',
        class {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
    );
});
vi.mock('@signalsafe/lesson-editor-react/SlideSimulator', () => ({ SlideSimulator: () => null }));
vi.mock('@signalsafe/lesson-editor-react/MarkdownEditor', () => ({
    MarkdownEditor: ({ label, markdown, onChange, onHtmlChange }: {
        label: string; markdown: string; onChange: (value: string) => void;
        onHtmlChange?: (value: string) => void;
    }) => <textarea aria-label={label} value={markdown} onChange={(event) => {
        onChange(event.currentTarget.value);
        onHtmlChange?.(event.currentTarget.value);
    }} />,
}));
afterEach(cleanup);
it('inserts a Bootstrap table and edits nested text with valid saved relationships', async () => {
    let current = JSON.stringify(createSlideDocument());
    function Editor() {
        const [text, setText] = useState(current);
        return (
            <LessonDocumentEditor
                text={text}
                onChange={(next) => {
                    current = next;
                    setText(next);
                }}
                properties={<p>Lesson metadata</p>}
            />
        );
    }
    render(<Editor />);
    fireEvent.click(screen.getByRole('button', { name: 'Add component', exact: true }));
    fireEvent.click(await screen.findByRole('button', { name: 'Table', exact: true }));
    await waitFor(() => expect(slideDocumentSchema.parse(JSON.parse(current)).version).toBe(3));
    const document = slideDocumentSchema.parse(JSON.parse(current));
    const blocks = Object.values(document.content).flatMap((slide) => slide.content);
    expect(blocks.filter((block) => block.type === 'Table')).toHaveLength(1);
    expect(blocks.filter((block) => block.type === 'TableHeader')).toHaveLength(2);
    expect(blocks.filter((block) => block.type === 'TableCell')).toHaveLength(2);
    const text = blocks.find((block) => block.type === 'Text');
    if (!text) throw new Error('Missing nested table text');
    const textIndex = blocks.findIndex((block) => block.props.id === text.props.id);
    fireEvent.click(screen.getByRole('button', { name: `${textIndex + 1}. Text`, exact: true }));
    const inspector = await screen.findByRole('region', { name: 'Text properties' });
    expect(within(inspector).queryByRole('textbox', { name: 'Text' })).toBeNull();
    fireEvent.doubleClick(within(screen.getByLabelText('Slide canvas')).getAllByText('Text')[0]);
    const input = await screen.findByRole('textbox', { name: 'Edit text on canvas' });
    fireEvent.change(input, { target: { value: '<strong>Edited cell</strong>' } });
    await waitFor(() => expect(current).toContain('Edited cell'));
    fireEvent.keyDown(input, { key: 'Escape' });
    await waitFor(() =>
        expect(within(screen.getByLabelText('Slide canvas')).getByText('Edited cell')).toBeVisible()
    );
    const edited = Object.values(slideDocumentSchema.parse(JSON.parse(current)).content)
        .flatMap((slide) => slide.content).find((block) => block.props.id === text.props.id);
    expect(edited?.type).toBe('Text');
    if (edited?.type === 'Text') {
        expect(edited.props.text).toBe('<strong>Edited cell</strong>');
        expect(edited.props.format).toBe('html');
    }
});

it('inserts a Bootstrap card with its default nested content', async () => {
    let saved = JSON.stringify(createSlideDocument());
    function Editor() {
        const [text, setText] = useState(saved);
        return <LessonDocumentEditor text={text} onChange={(next) => {
            saved = next;
            setText(next);
        }} properties={<p>Lesson metadata</p>} />;
    }
    render(<Editor />);
    fireEvent.click(screen.getByRole('button', { name: 'Add component', exact: true }));
    fireEvent.click(await screen.findByRole('button', { name: 'Card', exact: true }));
    await waitFor(() => expect(saved).toContain('CardBody'));
    const blocks = Object.values(slideDocumentSchema.parse(JSON.parse(saved)).content)
        .flatMap((slide) => slide.content);
    expect(blocks.some((block) => block.type === 'CardTitle')).toBe(true);
    expect(screen.getByRole('group', { name: 'Slide canvas' }).querySelector('.card .card-title')).not.toBeNull();
});

it('previews every Bootstrap and legacy family with native table/list structure and semantic headings', () => {
    const errors = vi.spyOn(console, 'error');
    const data: PuckSlideContentInput = {
        root: {
            props: {
                title: 'All component families',
                simulator: { visible: false, size: 'medium', position: 'right' },
            },
        },
        content: [],
    };
    let next = 0;
    const inlineParents = new Set<string>();
    function add(type: BootstrapBlockType, parentId?: string) {
        const block = createBootstrapBlock(type, `preview-${++next}`, parentId);
        if (block.type === 'Text' && parentId && inlineParents.has(parentId))
            block.props.element = 'span';
        data.content.push(block);
        if (type === 'Cite') inlineParents.add(block.props.id);
        return block.props.id;
    }
    const container = add('Container');
    add('Text', container);
    const figure = add('Figure', container);
    const caption = add('Figcaption', figure);
    add('Text', caption);
    const quote = add('Blockquote', container);
    add('Text', quote);
    add('Text', add('Cite', quote));
    const table = add('Table', container);
    add('Text', add('TableCaption', table));
    for (const section of ['TableHead', 'TableBody', 'TableFoot'] as const) {
        const row = add('TableRow', add(section, table));
        add('Text', add('TableHeader', row));
        add('Text', add('TableCell', row));
    }
    const stack = add('Stack', container);
    add('Divider', stack);
    add('Text', add('Alert', stack));
    add('Text', add('ContentListItem', add('ContentList', stack)));
    const definitions = add('DescriptionList', stack);
    add('Text', add('DescriptionTerm', definitions));
    add('Text', add('DescriptionDetails', definitions));
    const list = add('ListGroup', container);
    const item = add('ListGroupItem', list);
    add('Badge', item);
    add('Indicator', item);
    const card = add('Card', add('CardGroup', container));
    const header = add('CardHeader', card);
    add('Text', header);
    const body = add('CardBody', card);
    add('CardTitle', body);
    add('CardSubtitle', body);
    add('CardText', body);
    add('CardLink', body);
    add('Text', add('CardFooter', card));
    add('CardImage', card);
    add('Text', add('CardImageOverlay', card));
    data.content.push(
        {
            type: 'Heading',
            props: { id: 'legacy-heading', text: 'Legacy semantic heading', level: 3 },
        },
        { type: 'Paragraph', props: { id: 'legacy-paragraph', text: 'Legacy paragraph' } },
        {
            type: 'Callout',
            props: {
                id: 'legacy-callout',
                text: 'Timed callout',
                showAfterSeconds: 0,
                hideAfterSeconds: 10,
            },
        },
        {
            type: 'Image',
            props: { id: 'legacy-image', src: '/lesson.png', alt: 'Legacy illustration' },
        },
        { type: 'Row', props: { id: 'legacy-row', gap: 3, alignment: 'start' } },
        {
            type: 'Column',
            props: { id: 'legacy-column', parentId: 'legacy-row', width: 6, mobileWidth: 12 },
        },
        {
            type: 'Paragraph',
            props: { id: 'legacy-nested', parentId: 'legacy-column', text: 'Legacy nested column' },
        }
    );
    expect(new Set(data.content.map((block) => block.type)).size).toBe(
        BOOTSTRAP_BLOCK_TYPES.length + 6
    );
    const view = render(<LessonSlidePreview data={data} timeMs={1000} simulator={null} />);
    const renderedTable = view.container.querySelector('table');
    expect(renderedTable).not.toBeNull();
    expect(Array.from(renderedTable?.children ?? [], (child) => child.tagName)).toEqual([
        'CAPTION',
        'THEAD',
        'TBODY',
        'TFOOT',
    ]);
    for (const section of ['thead', 'tbody', 'tfoot']) {
        const node = renderedTable?.querySelector(section);
        expect(Array.from(node?.children ?? [], (child) => child.tagName)).toEqual(['TR']);
        expect(
            Array.from(node?.firstElementChild?.children ?? [], (child) => child.tagName)
        ).toEqual(['TH', 'TD']);
    }
    expect(renderedTable?.querySelector('div')).toBeNull();
    expect(view.container.querySelector('ul.list-group > li.list-group-item')).not.toBeNull();
    expect(
        screen.getByRole('heading', { level: 3, name: 'Legacy semantic heading' })
    ).toBeVisible();
    expect(screen.getByRole('heading', { level: 5, name: 'Card title' })).toBeVisible();
    expect(screen.getByRole('heading', { level: 6, name: 'Card subtitle' })).toBeVisible();
    expect(screen.getByText('Legacy nested column')).toBeVisible();
    expect(view.container.querySelector('.card-group > .card > .card-body')).not.toBeNull();
    expect(
        errors.mock.calls
            .flat()
            .some((value) =>
                /validateDOMNesting|cannot appear as a child|cannot be a child/.test(String(value))
            )
    ).toBe(false);
    errors.mockRestore();
});
