import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { expect, it, vi } from 'vitest';
import { LessonDocumentEditor } from '@signalsafe/lesson-editor-react/LessonDocumentEditor';
import {
    createSlideDocument,
    slideDocumentStructureSchema,
} from '@signalsafe/lesson-editor-react/slideDocument';
vi.mock('@signalsafe/lesson-editor-react/SlideSimulator', () => ({ SlideSimulator: () => null }));
it('keeps root settings on v3 through subsequent canvas changes', () => {
    let latest = JSON.stringify(createSlideDocument());
    function Editor() {
        const [text, setText] = useState(latest);
        latest = text;
        return <LessonDocumentEditor text={text} onChange={setText} properties={null} />;
    }
    render(<Editor />);
    expect(slideDocumentStructureSchema.parse(JSON.parse(latest)).version).toBe(3);
    fireEvent.change(screen.getByRole('combobox', { name: 'Slide padding' }), {
        target: { value: '2' },
    });
    let document = slideDocumentStructureSchema.parse(JSON.parse(latest));
    expect(document.version).toBe(3);
    const id = document.lesson.slides[0]!.id;
    expect(document.content[id]!.root.props.container).toMatchObject({ padding: 2 });
    fireEvent.change(screen.getByRole('combobox', { name: 'Slide background' }), {
        target: { value: 'dark' },
    });
    fireEvent.change(screen.getByRole('combobox', { name: 'Slide padding' }), {
        target: { value: '4' },
    });
    document = slideDocumentStructureSchema.parse(JSON.parse(latest));
    expect(document.version).toBe(3);
    expect(document.lesson.format).toBe('deliveryplus-slides-v3');
    expect(document.content[id]!.root.props.container).toMatchObject({
        padding: 4,
        background: 'dark',
    });
});

function mountDocument(initial = createSlideDocument()) {
    let latest = JSON.stringify(initial);
    function Editor() {
        const [text, setText] = useState(latest);
        latest = text;
        return <LessonDocumentEditor text={text} onChange={setText} properties={null} />;
    }
    render(<Editor />);
    return () => slideDocumentStructureSchema.parse(JSON.parse(latest));
}
it('inserts table captions before existing sections and prevents duplicate captions', async () => {
    const read = mountDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Add component' }));
    fireEvent.click(
        within(await screen.findByRole('dialog')).getByRole('button', {
            name: 'Table',
        })
    );
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'Add component' }));
    fireEvent.click(
        within(await screen.findByRole('dialog')).getByRole('button', {
            name: 'Table caption',
        })
    );
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    const document = read(),
        content = Object.values(document.content)[0]!;
    const table = content.content.find((block) => block.type === 'Table');
    if (!table) throw new Error('Missing table');
    expect(
        content.content
            .filter((block) => block.props.parentId === table.props.id)
            .map((block) => block.type)
    ).toEqual(['TableCaption', 'TableHead', 'TableBody']);
    fireEvent.click(screen.getByRole('button', { name: 'Add component' }));
    expect(
        within(await screen.findByRole('dialog')).getByRole('button', {
            name: 'Table caption',
        })
    ).toBeDisabled();
});
it('preserves nested relationships while omitting the parent component inspector', () => {
    const original = createSlideDocument(),
        id = original.lesson.slides[0]!.id;
    const read = mountDocument(
        slideDocumentStructureSchema.parse({
            ...original,
            content: {
                [id]: {
                    ...original.content[id],
                    content: [
                        { type: 'Row', props: { id: 'outer', gap: 3, alignment: 'stretch' } },
                        {
                            type: 'Column',
                            props: { id: 'column', parentId: 'outer', width: 12, mobileWidth: 12 },
                        },
                        { type: 'Row', props: { id: 'moving', gap: 2, alignment: 'start' } },
                        {
                            type: 'Column',
                            props: { id: 'child', parentId: 'moving', width: 12, mobileWidth: 12 },
                        },
                        {
                            type: 'Paragraph',
                            props: { id: 'text', parentId: 'child', text: 'Preserved' },
                        },
                    ],
                },
            },
        })
    );
    fireEvent.click(screen.getByRole('button', { name: '3. Row' }));
    expect(screen.queryByRole('combobox', { name: 'Container' })).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Parent component')).not.toBeInTheDocument();
    const document = read();
    expect(document.version).toBe(3);
    expect(
        document.content[id]!.content.find((block) => block.props.id === 'moving')?.props.parentId
    ).toBeUndefined();
    expect(
        document.content[id]!.content.find((block) => block.props.id === 'text')?.props
    ).toMatchObject({ parentId: 'child', text: 'Preserved' });
});
