import { $isLinkNode } from '@lexical/link';
import { BootstrapInlineCanvasEditor } from '@signalsafe/content-editor-react/BootstrapInlineCanvasEditor';
import { InlineCanvasEditor } from '@signalsafe/content-editor-react/InlineCanvasEditor';
import { MarkdownEditor } from '@signalsafe/content-editor-react/MarkdownEditor';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { $createParagraphNode, $createTextNode, $getRoot, $isElementNode, getNearestEditorFromDOMNode } from 'lexical';

afterEach(cleanup);

function changeText(text: string) {
    const editor = getNearestEditorFromDOMNode(screen.getByRole('textbox'));
    if (!editor) throw new Error('Editor did not mount');
    act(() => editor.update(() => {
        $getRoot().clear().append($createParagraphNode().append($createTextNode(text).toggleFormat('bold')));
    }, { discrete: true }));
}

it('ignores initial normalization and disabled edits and emits requested semantic HTML', () => {
    const props = { label: 'Author prose', markdown: 'Original', onChange: vi.fn(), onHtmlChange: vi.fn() };
    const view = render(<MarkdownEditor {...props} />);
    expect(screen.getByRole('textbox', { name: props.label }).textContent).toBe('Original');
    expect(props.onChange).not.toHaveBeenCalled();
    changeText('Edited');
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith('**Edited**');
    expect(props.onHtmlChange.mock.calls[0]?.[0]).toContain('<strong>');
    view.rerender(<MarkdownEditor {...props} markdown="External undo" disabled />);
    changeText('Disabled event');
    expect(props.onChange).toHaveBeenCalledTimes(1);
});

it('detaches change listeners on unmount', () => {
    const change = vi.fn(), html = vi.fn();
    const view = render(<MarkdownEditor label="Queued" markdown="" onChange={change} onHtmlChange={html} />);
    const editor = getNearestEditorFromDOMNode(screen.getByRole('textbox'));
    if (!editor) throw new Error('Editor did not mount');
    view.unmount();
    act(() => editor.update(() => { $getRoot().clear().append($createParagraphNode()); }, { discrete: true }));
    expect(change).not.toHaveBeenCalled();
    expect(html).not.toHaveBeenCalled();
});

it('preserves inline sanitation and external undo while keeping pointer and Escape actions inside the editor', () => {
    const changed = vi.fn(),
        closed = vi.fn(),
        pointer = vi.fn();
    const view = render(
        <div onPointerDown={pointer}>
            <BootstrapInlineCanvasEditor
                text="Original"
                format="plain"
                onChange={changed}
                onClose={closed}
            />
        </div>,
    );
    const textbox = screen.getByRole('textbox');
    fireEvent.pointerDown(textbox);
    expect(pointer).not.toHaveBeenCalled();
    changeText('<script>unsafe()</script>');
    expect(changed.mock.calls[0]?.[0]).toContain('&lt;script&gt;');
    view.rerender(
        <BootstrapInlineCanvasEditor
            text="External replacement"
            format="plain"
            onChange={changed}
            onClose={closed}
        />,
    );
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'ArrowLeft' });
    expect(closed).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
    expect(closed).toHaveBeenCalledOnce();
});
it('keeps the ordinary inline editor pointer boundary and keyboard completion action', () => {
    const pointer = vi.fn(),
        close = vi.fn();
    render(
        <div onPointerDown={pointer}>
            <InlineCanvasEditor
                type="Heading"
                text="Text"
                headingLevel={3}
                onChange={vi.fn()}
                onClose={close}
            />
        </div>,
    );
    fireEvent.pointerDown(screen.getByRole('textbox'));
    fireEvent.click(screen.getByRole('textbox'));
    expect(pointer).not.toHaveBeenCalled();
    expect(screen.getByRole('group', { name: 'Inline text editor' })).toHaveAttribute(
        'data-heading-level',
        '3',
    );
    fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Escape' });
    expect(close).toHaveBeenCalledOnce();
});

it('resynchronizes external bootstrap text and preserves explicit inline heading metadata', () => {
    const close = vi.fn(),
        change = vi.fn();
    const view = render(
        <BootstrapInlineCanvasEditor
            text="First"
            format="plain"
            onChange={change}
            onClose={close}
        />,
    );
    expect(screen.getByRole('textbox').textContent).toBe('First');
    view.rerender(
        <BootstrapInlineCanvasEditor
            text="External **undo**"
            format="plain"
            onChange={change}
            onClose={close}
        />,
    );
    expect(screen.getByRole('textbox').textContent).toBe('External **undo**');
    expect(change).not.toHaveBeenCalled();
    view.rerender(
        <InlineCanvasEditor
            type="Heading"
            text="Heading"
            headingLevel={4}
            onChange={change}
            onClose={close}
        />,
    );
    expect(screen.getByRole('group', { name: 'Inline text editor' })).toHaveAttribute(
        'data-heading-level',
        '4',
    );
});

it('lets ordinary typing keys propagate from the inline editor', () => {
    const close = vi.fn(),
        key = vi.fn();
    const view = render(
        <InlineCanvasEditor type="Paragraph" text="Draft" onChange={vi.fn()} onClose={close} />,
    );
    const parent = view.container.parentElement;
    if (!parent) throw new Error('Missing editor host');
    parent.addEventListener('keydown', key);
    try {
        fireEvent.keyDown(screen.getByRole('group', { name: 'Inline text editor' }), {
            key: 'ArrowRight',
        });
        expect(key).toHaveBeenCalledOnce();
        expect(close).not.toHaveBeenCalled();
    } finally {
        parent.removeEventListener('keydown', key);
    }
});

it('emits portable semantic underline and strike markup', () => {
    const changed=vi.fn();
    render(<MarkdownEditor label="Formatted" markdown="" onChange={vi.fn()} onHtmlChange={changed} />);
    const editor = getNearestEditorFromDOMNode(screen.getByRole('textbox'));
    if (!editor) throw new Error('Editor did not mount');
    act(() => editor.update(() => {
        $getRoot().clear().append($createParagraphNode().append(
            $createTextNode('Both').toggleFormat('underline').toggleFormat('strikethrough'),
            $createTextNode('Under').toggleFormat('underline'),
            $createTextNode('Strike').toggleFormat('strikethrough'),
        ));
    }, { discrete: true }));
    const html=changed.mock.calls[0]?.[0];
    if(typeof html!=='string') throw new Error('Missing HTML change');
    const output=new DOMParser().parseFromString(html,'text/html');
    expect(output.querySelector('s u, u s')?.textContent,html).toBe('Both');
    expect([...output.querySelectorAll('u')].map(node=>node.textContent)).toContain('Under');
    expect([...output.querySelectorAll('s')].map(node=>node.textContent)).toContain('Strike');
});

it('keeps approved semantic elements through editing and strips unsupported attributes', () => {
    const emit = vi.fn();
    render(<MarkdownEditor label="Glossary" markdown={'<abbr title="Web" onclick="ignored()">WWW</abbr> <small class="text-body-secondary">note</small> <cite>Source</cite> <span lang="de">Hallo</span> <span>plain</span> <strong lang="es">Hola</strong> <a href="#link" class="alert-link" target="_blank" title="Learn">Learn</a> <a href="#plain">Plain</a> <a class="alert-link" href="javascript:bad()">Unsafe</a> <a class="alert-link" href="relative">Relative</a>'}
        onChange={vi.fn()} onHtmlChange={emit} />);
    const field = screen.getByRole('textbox');
    const editor = getNearestEditorFromDOMNode(field);
    if (!editor) throw new Error('Editor did not mount');
    act(() => editor.update(() => {
        const root = $getRoot().getFirstChildOrThrow();
        if (!$isElementNode(root)) throw new Error('Expected a paragraph');
        const link = root.getChildren().find($isLinkNode);
        if (!link) throw new Error('Expected an editable link');
        link.setURL('#changed');
        root.append($createTextNode('!'));
    }, { discrete: true }));
    const result = new DOMParser().parseFromString(emit.mock.calls[0]?.[0], 'text/html');
    expect(result.querySelector('abbr')?.title).toBe('Web');
    expect(result.querySelector('small')?.className).toBe('text-body-secondary');
    expect(result.querySelector('cite')?.textContent).toBe('Source');
    expect(result.querySelector('span[lang=de]')?.textContent).toBe('Hallo');
    expect(result.querySelector('strong[lang=es]')?.textContent).toBe('Hola');
    expect(result.querySelector('a.alert-link[href="#changed"][title=Learn]')?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(result.querySelectorAll('a')).toHaveLength(2);
    expect(result.body.textContent).toContain('Unsafe');
    expect(result.querySelector('a[href="#plain"]')?.textContent).toBe('Plain');
    expect(result.querySelector('[onclick]')).toBeNull();
});

it('validates serialized inline markup before updating the editable DOM', () => {
    render(<MarkdownEditor label="Restore" markdown="<cite>Sample</cite>" onChange={vi.fn()} onHtmlChange={vi.fn()} />);
    const field = screen.getByRole('textbox');
    const editor = getNearestEditorFromDOMNode(field);
    if (!editor) throw new Error('Editor missing');
    const restore = (inline: string) => act(() => editor.update(() => {
        const node = $getRoot().getAllTextNodes()[0].getParentOrThrow();
        node.updateFromJSON({...node.exportJSON(), $: { inline }});
    }, { discrete: true }));
    restore('<abbr title="Updated" onclick="bad()"></abbr>');
    expect(field.querySelector('abbr')?.title).toBe('Updated');
    expect(field.querySelector('[onclick]')).toBeNull();
    restore('<script>bad()</script>');
    expect(field.querySelector('script, abbr')).toBeNull();
    expect(field.textContent).toBe('Sample');
});
