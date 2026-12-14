import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { App } from '../showcase/src/App';

vi.mock('@signalsafe/content-editor-react/JsonTextEditor', () => ({ default: ({ ariaLabel, value }: Readonly<{ ariaLabel: string; value: string }>) => <textarea aria-label={ariaLabel} value={value} readOnly /> }));

afterEach(() => { cleanup(); localStorage.clear(); });

it('composes a portable sample and saves, restores and reviews its own presentation state', async () => {
    render(<App />);
    expect(await screen.findByRole('heading', { name: 'Build clear presentations' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Add slide' }));
    expect(await screen.findByRole('button', { name: '04 Slide 4' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Save draft' }));
    expect(screen.getByText('Sample draft saved in this tab.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Duplicate slide' }));
    expect(await screen.findByRole('button', { name: '05 Slide 4 (copy)' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('button', { name: '05 Slide 4 (copy)' })).not.toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: 'Review' }));
    expect(screen.getByText('Review the current sample presentation.')).toBeInTheDocument();
});
