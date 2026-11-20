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
