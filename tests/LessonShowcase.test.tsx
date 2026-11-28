import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from '../showcase/App';
import { exampleDocument } from '../showcase/fixtures';
import { slideDocumentSchema } from '../src/slideDocument';
vi.mock('@signalsafe/content-editor-react/MarkdownEditor', () => ({ MarkdownEditor: () => null }));
vi.mock('../src/SlideSimulator', () => ({ SlideSimulator: () => null }));
afterEach(cleanup);
it('uses valid deterministic populated and empty lesson documents', () => {
    const document = exampleDocument();
    expect(exampleDocument()).toEqual(document);
    expect(slideDocumentSchema.safeParse(document).success).toBe(true);
    expect(Object.values(document.content).some(data => data.content.some(block => block.type === 'Card'))).toBe(true);
    expect(Object.values(exampleDocument(true).content).every(data => !data.content.length)).toBe(true);
});
it('mounts the real editor tabs, panels, collection controls and JSON editor', () => {
    render(<App />);
    expect(screen.getByRole('tab', { name: 'Canvas' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Add slide' })).toBeVisible();
    expect(screen.getByText('Slide properties', { selector: '.editor-panel-title' })).toBeVisible();
    fireEvent.click(screen.getByRole('tab', { name: 'Source' }));
    expect(screen.getByRole('textbox', { name: 'Lesson content JSON' })).toBeVisible();
    expect(screen.queryByRole('navigation', { name: 'Lesson examples' })).toBeNull();
    fireEvent.click(screen.getByRole('tab', { name: 'Canvas' }));
    expect(screen.getByRole('tab', { name: 'Canvas' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryByRole('heading', { name: 'Learn with Bootstrap' })).toBeNull();
});

it('keeps site theme, variant and panels together in Layout without a separate customer settings page', () => {
    render(<App />);
    expect(screen.queryByRole('button', {name:'Customer settings', exact:true})).toBeNull();
    fireEvent.click(screen.getByRole('button', {name:'Layout', exact:true}));
    const layout = screen.getByRole('menu', {name:'Layout', exact:true});
    for (const name of ['Theme','Variant','Panels']) expect(within(layout).getByRole('menuitem', {name, exact:true})).toBeVisible();
    fireEvent.click(within(layout).getByRole('menuitem', {name:'Theme', exact:true}));
    expect(within(layout).getByRole('menuitemradio', {name:'Sandstone', exact:true})).toHaveAttribute('aria-checked','true');
});
