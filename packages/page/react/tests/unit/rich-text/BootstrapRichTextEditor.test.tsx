import { BootstrapInlineCanvasEditor } from '@signalsafe/content-editor-react/BootstrapInlineCanvasEditor';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
afterEach(cleanup);
it('opens formatted text in the canvas editor and exits without changing content', async () => {
    const change = vi.fn();
    const close = vi.fn();
    render(<BootstrapInlineCanvasEditor text="<strong>Canvas</strong>" format="html" onChange={change} onClose={close} />);
    const editor = await screen.findByRole('textbox', { name: 'Edit text on canvas' });
    await waitFor(() => expect(editor.textContent).toBe('Canvas'));
    expect(editor.querySelector('strong, b')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Done editing' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Apply format' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Done editing' }));
    expect(close).toHaveBeenCalledOnce();
    expect(change).not.toHaveBeenCalled();
});
it('preserves literal markup in plain text', async () => {
    render(<BootstrapInlineCanvasEditor text="<b>Literal</b>" format="plain" onChange={vi.fn()} onClose={vi.fn()} />);
    const editor = await screen.findByRole('textbox', { name: 'Edit text on canvas' });
    await waitFor(() => expect(editor.textContent).toBe('<b>Literal</b>'));
    expect(editor.querySelector('b')).toBeNull();
});

it.each([
    ['plain', '# Literal heading & **stars**', '# Literal heading & **stars**'],
    ['plain', '1. not a list', '1. not a list'],
    ['html', 'Fish &amp; chips', 'Fish & chips'],
    ['html', '  &#32; trimmed?  ', '    trimmed?  '],
    ['html', '<script>ignored</script><span onclick="ignored()">Visible</span>', 'Visible'],
    ['plain', '</span><strong>literal</strong>', '</span><strong>literal</strong>'],
    ['plain', '  Exact   spacing  ', '  Exact   spacing  '],
] as const)('keeps %s canvas text literal during edits to %s', (format, text, expected) => {
    const change = vi.fn();
    render(<BootstrapInlineCanvasEditor text={text} format={format} onChange={change} onClose={vi.fn()} />);
    const editor = screen.getByRole('textbox');
    expect(editor.textContent).toBe(expected);
    expect(editor.querySelector('h1,ol,strong')).toBeNull();
    expect(change).not.toHaveBeenCalled();
});

it('keeps authored HTML inert when the parser is unavailable', () => {
    const change = vi.fn();
    vi.stubGlobal('DOMParser', undefined);
    try {
        render(<BootstrapInlineCanvasEditor text="<strong>Unavailable</strong>" format="html" onChange={change} onClose={vi.fn()} />);
        expect(screen.getByRole('textbox').textContent).toBe('');
        expect(screen.getByRole('textbox').querySelector('strong')).toBeNull();
        expect(change).not.toHaveBeenCalled();
    } finally {
        vi.unstubAllGlobals();
    }
});
