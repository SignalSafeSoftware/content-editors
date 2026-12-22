import { createElement } from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import { MarkdownEditor } from '../../../src/rich-text/MarkdownEditor';

const observer = globalThis.ResizeObserver;
beforeEach(() => vi.stubGlobal('ResizeObserver', observer));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
it('keeps inline controls while omitting block, list and link actions for a minimal editor', () => {
    const view = render(createElement(MarkdownEditor, { label: 'Description', markdown: 'Text', minimal: true, showLinkControl: false, onChange: vi.fn() }));
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Inline code' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Block type' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Numbered list' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Create link' })).toBeNull();
    view.unmount();
});
it('cancels pending focus on unmount', () => {
    const cancel = vi.fn();
    vi.stubGlobal('requestAnimationFrame', () => 42);
    vi.stubGlobal('cancelAnimationFrame', cancel);
    const view = render(createElement(MarkdownEditor, { label: 'Description', markdown: '', focusOnMount: true, onChange: vi.fn() }));
    view.unmount();
    expect(cancel).toHaveBeenCalledWith(42);
});

it('inherits the canvas palette for its rich-text editing surface', async () => {
    const { CanvasThemeProvider } = await import("../../../src/appearance/CanvasTheme");
    const view = render(createElement(CanvasThemeProvider, null, createElement(MarkdownEditor, { label: 'Description', markdown: 'Text', onChange: vi.fn() })));
    expect(view.container.querySelector('.canvas-palette-Sandstone.canvas-mode-light')).toBeInTheDocument();
});

it('keeps toolbar contrast observation inside the editor instead of scanning every body mutation', () => {
    const observe = vi.spyOn(globalThis.MutationObserver.prototype, 'observe');
    try {
        const view = render(createElement(MarkdownEditor, { label: 'Notes', markdown: 'Text', onChange: vi.fn() }));
        const targets = observe.mock.calls.map(([target]) => target);
        expect(targets).toContain(view.container.querySelector('.content-text-field'));
        expect(targets).not.toContain(view.container.ownerDocument.body);
    } finally {
        observe.mockRestore();
    }
});
