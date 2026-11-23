import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { PuckPropertyField, slideFields } from '@signalsafe/lesson-editor-react/puckFields';
afterEach(cleanup);
it('uses labelled Bootstrap controls for existing slide text and select properties', () => {
    const change = vi.fn();
    const { container, rerender } = render(
        <PuckPropertyField<string> field={slideFields.title} value="A slide" onChange={change} />
    );
    const input = screen.getByRole('textbox', { name: 'Slide name' });
    expect(input).toHaveClass('form-control');
    fireEvent.change(input, { target: { value: 'New slide' } });
    expect(change).toHaveBeenCalledWith('New slide');
    rerender(
        <PuckPropertyField<string> field={slideFields.transition} value="none" onChange={change} />
    );
    const select = screen.getByRole('combobox', { name: 'Transition' });
    expect(select).toHaveClass('form-select');
    fireEvent.change(select, { target: { value: 'fade' } });
    expect(change).toHaveBeenCalledWith('fade');
    expect(container.querySelector('[class*="Puck"]')).toBeNull();
});
it('retains numeric bounds and emits finite numbers without blank coercion', () => {
    const change = vi.fn();
    render(
        <PuckPropertyField<number>
            field={slideFields.durationSeconds}
            value={12}
            onChange={change}
        />
    );
    const input = screen.getByRole('spinbutton', { name: 'Duration (seconds)' });
    expect(input).toHaveAttribute('min', '1');
    expect(input).toHaveAttribute('max', '120');
    fireEvent.change(input, { target: { value: '25' } });
    expect(change).toHaveBeenLastCalledWith(25);
    fireEvent.change(input, { target: { value: '' } });
    expect(change).toHaveBeenCalledOnce();
});

it('keeps incomplete unit values local and clears optional dimensions on commit', async () => {
    const { BootstrapProperties } = await import('@signalsafe/lesson-editor-react/BootstrapProperties');
    const { createBootstrapBlock } = await import('@signalsafe/lesson-editor-react/bootstrapRegistry');
    const change = vi.fn();
    const block = createBootstrapBlock('Group', 'group');
    const { rerender } = render(<BootstrapProperties block={block} onChange={change} />);
    const input = screen.getByRole('textbox', { name: /min width/i });
    fireEvent.change(input, { target: { value: '3' } });
    expect(input).toHaveValue('3');
    expect(change).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(change).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: '3px' } });
    fireEvent.blur(input);
    expect(change).toHaveBeenLastCalledWith({ minWidth: '3px' });
    rerender(<BootstrapProperties block={{ ...block, props: { ...block.props, minWidth: '3px' } }} onChange={change} />);
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);
    expect(change).toHaveBeenLastCalledWith({ minWidth: null });
});

it('only offers Default for nullable enums', async () => {
    const { BootstrapProperties } = await import('@signalsafe/lesson-editor-react/BootstrapProperties');
    const { createBootstrapBlock } = await import('@signalsafe/lesson-editor-react/bootstrapRegistry');
    render(<BootstrapProperties block={createBootstrapBlock('Ratio', 'ratio')} onChange={vi.fn()} />);
    expect(screen.getByRole('combobox', { name: 'Aspect ratio' }).querySelector('option[value=""]')).toBeNull();
    expect(screen.getByRole('combobox', { name: 'Background' }).querySelector('option[value=""]')).not.toBeNull();
});

it('lets authors complete an embed URL before committing', async () => {
    const { BootstrapProperties } = await import('@signalsafe/lesson-editor-react/BootstrapProperties');
    const { createBootstrapBlock } = await import('@signalsafe/lesson-editor-react/bootstrapRegistry');
    const change = vi.fn();
    render(<BootstrapProperties block={createBootstrapBlock('Embed', 'embed')} onChange={change} />);
    const input = screen.getByRole('textbox', { name: 'Src' });
    fireEvent.change(input, { target: { value: 'https:' } });
    expect(input).toHaveValue('https:');
    expect(change).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: 'https://www.youtube-nocookie.com/embed/lesson' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(change).toHaveBeenLastCalledWith({ src: 'https://www.youtube-nocookie.com/embed/lesson' });
});

it.each(['select', 'radio'] as const)(
    'selects supported %s choices without coercing hidden object options',
    (type) => {
        const change = vi.fn();
        const unsafeString = vi.fn(() => {
            throw new Error('Object choices must never be converted to text');
        });
        render(
            <PuckPropertyField<string>
                field={{
                    type,
                    label: 'Supported choice',
                    options: [
                        { label: 'Unsafe object', value: { toString: unsafeString } },
                        { label: 'Object collision', value: {} },
                        { label: 'Initial', value: 'initial' },
                        { label: 'Literal object text', value: '[object Object]' },
                    ],
                }}
                value="initial"
                onChange={change}
            />,
        );
        expect(screen.getAllByRole('option')).toHaveLength(2);
        fireEvent.change(screen.getByRole('combobox', { name: 'Supported choice' }), {
            target: { value: '[object Object]' },
        });
        expect(change).toHaveBeenCalledExactlyOnceWith('[object Object]');
        expect(unsafeString).not.toHaveBeenCalled();
    },
);
