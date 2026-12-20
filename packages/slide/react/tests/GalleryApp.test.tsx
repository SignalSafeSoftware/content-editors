import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { EditorSiteTheme } from '@signalsafe/content-editor-react/EditorLayoutMenu';
import { App } from '../showcase/src/App';

vi.mock('../showcase/src/SlideGallery', () => ({ SlideGallery: ({ siteTheme }: Readonly<{ siteTheme: EditorSiteTheme }>) => <>
    <output aria-label="Current site theme">{siteTheme.theme}</output>
    <button onClick={() => siteTheme.onThemeChange('Flatly')}>Supported site theme</button>
    <button onClick={() => siteTheme.onThemeChange('Unavailable')}>Unknown site theme</button>
</> }));
afterEach(cleanup);
it('accepts a supported theme and ignores an invalid host selection', () => {
    render(<App />);
    expect(screen.getByLabelText('Current site theme')).toHaveTextContent('Sandstone');
    fireEvent.click(screen.getByRole('button', { name: 'Supported site theme' }));
    expect(screen.getByLabelText('Current site theme')).toHaveTextContent('Flatly');
    fireEvent.click(screen.getByRole('button', { name: 'Unknown site theme' }));
    expect(screen.getByLabelText('Current site theme')).toHaveTextContent('Flatly');
});
