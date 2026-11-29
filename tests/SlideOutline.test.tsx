import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlideOutline } from '../src/SlideOutline';
import { SLIDE_DRAG_TYPE } from '@signalsafe/content-editor-react/ReorderHandle';
afterEach(cleanup);
const slides = ['One', 'Two'].map(title => ({ id: title, title, durationMs: 1000, transition: 'none' as const }));
it('retains selection, expansion, scoped keyboard and exact reorder targets', () => {
    const select = vi.fn(), toggle = vi.fn(), key = vi.fn(), reorder = vi.fn();
    const view = render(<SlideOutline slides={slides} selectedId="One" editing expanded title={slide => slide.title === 'One' ? 'First' : ''}
        onSelect={select} onToggle={toggle} onKeyDown={key} onReorder={reorder} actions={() => <span>Actions</span>}><p>Content tree</p></SlideOutline>);
    expect(screen.getByText('Content tree')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Collapse slide 1' }));expect(toggle).toHaveBeenCalledWith(0);
    fireEvent.click(screen.getByRole('button', { name: '02 Two' }));expect(select).toHaveBeenCalledWith(1);
    fireEvent.keyDown(screen.getByRole('button', { name: '01 First' }), { key: 'ArrowDown' });expect(key).toHaveBeenCalled();
    const handle = screen.getByRole('button', { name: 'Reorder slide 1' });
    fireEvent.keyDown(handle, { key: 'ArrowDown', altKey: true });expect(reorder).toHaveBeenLastCalledWith('One', 'Two', true);
    fireEvent.keyDown(handle, { key: 'ArrowUp', altKey: true });
    const target = screen.getByRole('button', { name: '02 Two' }).closest('.lesson-reorder-target');
    if (!target) throw new Error('Missing target');
    const dataTransfer = { types: [SLIDE_DRAG_TYPE], getData: () => 'One' };
    fireEvent.drop(target, { dataTransfer });expect(reorder).toHaveBeenCalledWith('One', 'Two', false);
    view.rerender(<SlideOutline slides={slides} selectedId="Two" editing={false} expanded={false} onSelect={select} onToggle={toggle} onReorder={reorder} />);
    fireEvent.keyDown(screen.getByRole('button', { name: '02 Two' }), { key: 'ArrowDown' });
    reorder.mockClear();fireEvent.drop(target, { dataTransfer });expect(reorder).not.toHaveBeenCalled();
});
