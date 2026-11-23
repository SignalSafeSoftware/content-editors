import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { BootstrapProperties } from '../src/BootstrapProperties';
import { createBootstrapBlock } from '../src/bootstrapRegistry';
import { CanvasToolsContext, ColumnResizeHandle, resizeColumns } from '../src/CanvasLayoutTools';
import { LessonDraftStatus } from '../src/LessonDraftStatus';
import { SlideOverview } from '../src/SlideOverview';
import { PuckPropertyField } from '../src/puckFields';
import { createSlideDocument } from '../src/slideDocument';
import { createSlideTemplate } from '../src/slideTemplates';
import type { PuckSlideData } from '../src/slideCanvasTypes';

vi.mock('../src/PuckSlideEditor', () => ({ LessonSlidePreview: () => null }));
afterEach(cleanup);

it.each([
    ['fixed', false],
    ['fluid', true],
    ['sm', 'sm'],
    ['md', 'md'],
    ['lg', 'lg'],
    ['xl', 'xl'],
    ['xxl', 'xxl'],
] as const)('retains the container width value for %s', (selected, expected) => {
    const change = vi.fn();
    render(
        <BootstrapProperties
            block={createBootstrapBlock('Container', 'container')}
            onChange={change}
        />
    );
    fireEvent.change(screen.getByRole('combobox', { name: 'Container width' }), {
        target: { value: selected },
    });
    expect(change).toHaveBeenCalledExactlyOnceWith({ fluid: expected });
});

it('keeps incomplete property drafts and focused input identity across unrelated rerenders', () => {
    const block = createBootstrapBlock('Group', 'group');
    const change = vi.fn();
    const { rerender } = render(<BootstrapProperties block={block} onChange={change} />);
    const input = screen.getByRole('textbox', { name: /min width/i });
    input.focus();
    fireEvent.change(input, { target: { value: '3' } });
    rerender(<BootstrapProperties block={{ ...block }} onChange={change} />);
    expect(screen.getByRole('textbox', { name: /min width/i })).toBe(input);
    expect(input).toHaveFocus();
    expect(input).toHaveValue('3');
    fireEvent.blur(input);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(change).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: 'Escape' });
    expect(input).toHaveValue('');
    expect(input).not.toHaveAttribute('aria-invalid');
});

it('retains a string custom field renderer and its own callback value', () => {
    const change = vi.fn();
    render(
        <PuckPropertyField<string>
            value="draft"
            onChange={change}
            field={{
                type: 'custom',
                render: ({ id, name, value, onChange }) => (
                    <input
                        id={id}
                        name={name}
                        aria-label="Custom string"
                        value={value}
                        onChange={(event) => onChange(event.currentTarget.value)}
                    />
                ),
            }}
        />
    );
    fireEvent.change(screen.getByRole('textbox', { name: 'Custom string' }), {
        target: { value: '' },
    });
    expect(change).toHaveBeenCalledExactlyOnceWith('');
});

it('retains a numeric custom renderer without coercing its callback through text', () => {
    const change = vi.fn();
    render(
        <PuckPropertyField<number>
            value={2}
            onChange={change}
            field={{
                type: 'custom',
                render: ({ value, onChange }) => (
                    <button type="button" onClick={() => onChange(value + 0.25)}>
                        Custom number
                    </button>
                ),
            }}
        />
    );
    fireEvent.click(screen.getByRole('button', { name: 'Custom number' }));
    expect(change).toHaveBeenCalledExactlyOnceWith(2.25);
});

it.each(['select', 'radio'] as const)(
    'keeps %s numeric choices and zero without stringifying its emitted value',
    (type) => {
        const change = vi.fn();
        render(
            <PuckPropertyField<number>
                value={0}
                onChange={change}
                field={{
                    type,
                    label: 'Numeric choice',
                    options: [
                        { label: 'Zero', value: 0 },
                        { label: 'One', value: 1 },
                    ],
                }}
            />
        );
        const input = screen.getByRole('combobox', { name: 'Numeric choice' });
        expect(input).toHaveValue('0');
        fireEvent.change(input, { target: { value: '1' } });
        expect(change).toHaveBeenCalledExactlyOnceWith(1);
    }
);

it('retains textarea empty values and line breaks', () => {
    const change = vi.fn();
    render(
        <PuckPropertyField<string>
            value="before"
            onChange={change}
            field={{ type: 'textarea', label: 'Prose', placeholder: 'Write prose' }}
        />
    );
    const input = screen.getByRole('textbox', { name: 'Prose' });
    expect(input.tagName).toBe('TEXTAREA');
    expect(input).toHaveAttribute('placeholder', 'Write prose');
    fireEvent.change(input, { target: { value: 'line one\nline two' } });
    fireEvent.change(input, { target: { value: '' } });
    expect(change.mock.calls).toEqual([['line one\nline two'], ['']]);
});

it.each([
    { failed: true, saving: true, dirty: true, expected: 'Failure', role: 'alert' },
    { failed: false, saving: true, dirty: true, expected: 'Saving… You can keep editing.', role: 'status' },
    { failed: false, saving: false, dirty: true, expected: 'Unsaved changes', role: 'status' },
] as const)('retains draft message priority: $expected', ({ failed, saving, dirty, expected, role }) => {
    const savedAt = new Date('2026-01-01T12:00:00Z');
    const format = vi.spyOn(savedAt, 'toLocaleTimeString');
    render(
        <LessonDraftStatus state={{ failed, saving, dirty, failureMessage: 'Failure', savedAt }} />
    );
    expect(screen.getByRole(role)).toHaveTextContent(expected);
    expect(format).not.toHaveBeenCalled();
});

it('formats the last saved time only for a clean successful draft', () => {
    const savedAt = new Date('2026-01-01T12:00:00Z');
    vi.spyOn(savedAt, 'toLocaleTimeString').mockReturnValue('local time');
    const state = { failed: false, failureMessage: '', saving: false, dirty: false, savedAt };
    const { rerender } = render(<LessonDraftStatus state={state} />);
    expect(screen.getByRole('status')).toHaveTextContent('Saved at local time');
    rerender(<LessonDraftStatus state={{ ...state, savedAt: null }} />);
    expect(screen.getByRole('status')).toHaveTextContent('No unsaved changes');
    rerender(<LessonDraftStatus state={{ ...state, failed: true }} />);
    expect(screen.getByRole('alert')).toBeEmptyDOMElement();
});

it('keeps resizing immutable, ignores invalid siblings and preserves left identity precedence', () => {
    const data = createSlideTemplate('two-column');
    const columns = data.content.filter((block) => block.type === 'Column');
    const [left, right] = columns;
    if (!left || !right) throw new Error('Missing template columns');
    expect(resizeColumns(data, 'missing', right.props.id, 2)).toBe(data);
    const resized = resizeColumns(data, left.props.id, right.props.id, 2.6);
    expect(resized.content.filter((block) => block.type === 'Column').map((block) => block.props.width))
        .toEqual([3, 9]);
    expect(data.content.filter((block) => block.type === 'Column').map((block) => block.props.width))
        .toEqual([6, 6]);
    const same = resizeColumns(data, left.props.id, left.props.id, 3);
    expect(same.content.find((block) => block.props.id === left.props.id)?.props).toMatchObject({ width: 3 });
});

it.each([
    ['ArrowLeft', 5], ['ArrowRight', 7], ['Home', 1], ['End', 11],
] as const)('resizes with %s and owns its handled keyboard event', (key, expected) => {
    const data = createSlideTemplate('two-column');
    const column = data.content.find((block) => block.type === 'Column');
    if (!column) throw new Error('Missing template column');
    const change = vi.fn<(data: PuckSlideData, label: string) => void>();
    const bubble = vi.fn();
    render(
        <CanvasToolsContext.Provider value={{ data, selectedId: '', change, inspectImage: vi.fn() }}>
            <ColumnResizeHandle id={column.props.id} />
        </CanvasToolsContext.Provider>
    );
    document.addEventListener('keydown', bubble);
    try {
        const handle = screen.getByRole('slider');
        expect(fireEvent.keyDown(handle, { key })).toBe(false);
        expect(bubble).not.toHaveBeenCalled();
        expect(change).toHaveBeenCalledOnce();
        const result = change.mock.calls[0]?.[0];
        expect(result?.content.find((block) => block.props.id === column.props.id)?.props)
            .toMatchObject({ width: expected });
        change.mockClear();
        expect(fireEvent.keyDown(handle, { key: 'Enter' })).toBe(true);
        expect(change).not.toHaveBeenCalled();
        expect(bubble).toHaveBeenCalledOnce();
    } finally {
        document.removeEventListener('keydown', bubble);
    }
});

it.each([
    ['ArrowRight', 0, 1], ['ArrowDown', 0, 1], ['ArrowLeft', 2, 1],
    ['ArrowUp', 2, 1], ['Home', 2, 0], ['End', 0, 2],
] as const)('navigates the named native overview with %s before focusing its destination', (key, from, to) => {
    const document = createSlideDocument('', 'First', [
        { name: 'First', description: '' },
        { name: 'Second', description: '' },
        { name: 'Third', description: '' },
    ]);
    const selected = document.lesson.slides[from];
    if (!selected) throw new Error('Missing selected slide');
    const select = vi.fn(() => expect(buttons[from]).toHaveFocus());
    render(
        <SlideOverview slides={document.lesson.slides} content={document.content}
            selectedId={selected.id} editing={false} onSelect={select} onReorder={vi.fn()} />
    );
    const region = screen.getByRole('region', { name: 'Slide overview' });
    expect(region.tagName).toBe('SECTION');
    const buttons = within(region).getAllByRole('button');
    const source = buttons[from];
    if (!source) throw new Error('Missing source button');
    source.focus();
    expect(fireEvent.keyDown(source, { key })).toBe(false);
    expect(select).toHaveBeenCalledExactlyOnceWith(to);
    expect(buttons[to]).toHaveFocus();
    select.mockClear();
    expect(fireEvent.keyDown(source, { key: 'Enter' })).toBe(true);
    expect(select).not.toHaveBeenCalled();
});

it.each([['ArrowLeft', 0], ['ArrowUp', 0], ['ArrowRight', 1], ['ArrowDown', 1]] as const)(
    'leaves overview boundary %s at slide %s unhandled', (key, index) => {
        const document = createSlideDocument('', 'First', [
            { name: 'First', description: '' }, { name: 'Second', description: '' },
        ]);
        const slide = document.lesson.slides[index];
        if (!slide) throw new Error('Missing boundary slide');
        const select = vi.fn();
        render(
            <SlideOverview slides={document.lesson.slides} content={document.content}
                selectedId={slide.id} editing={false} onSelect={select} onReorder={vi.fn()} />
        );
        const button = within(screen.getByRole('region', { name: 'Slide overview' }))
            .getAllByRole('button')[index];
        if (!button) throw new Error('Missing boundary button');
        button.focus();
        expect(fireEvent.keyDown(button, { key })).toBe(true);
        expect(select).not.toHaveBeenCalled();
        expect(button).toHaveFocus();
    }
);
