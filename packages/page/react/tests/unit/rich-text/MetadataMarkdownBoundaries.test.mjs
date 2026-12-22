import { createElement } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { $createTextNode, $getRoot, getNearestEditorFromDOMNode } from 'lexical';
import MetadataMarkdownEditor from '../../../src/rich-text/MetadataMarkdownEditor';

afterEach(cleanup);

it('keeps the accessible name, placeholder and blur callback synchronized', () => {
    const props = { label: 'Descripción', markdown: '', onChange: vi.fn() };
    const view = render(createElement(MetadataMarkdownEditor, props));
    const field = screen.getByRole('textbox', { name: props.label });
    expect(field).not.toHaveAttribute('aria-placeholder');
    const onBlur = vi.fn();
    view.rerender(createElement(MetadataMarkdownEditor, { ...props, placeholder: 'Escribir', onBlur }));
    expect(field).toHaveAttribute('aria-placeholder', 'Escribir');
    fireEvent.blur(field);
    expect(onBlur).toHaveBeenCalledOnce();
});

it('ignores normalization and disabled edits, retaining the same field across replacements', async () => {
    const props = { label: 'Notes', markdown: 'Notes', onChange: vi.fn() };
    const view = render(createElement(MetadataMarkdownEditor, props));
    const field = screen.getByRole('textbox');
    const editor = getNearestEditorFromDOMNode(field);
    const edit = () => act(async () => editor.update(() => {
        $getRoot().getFirstChildOrThrow().clear().append($createTextNode('Changed'));
    }, { discrete: true }));
    view.rerender(createElement(MetadataMarkdownEditor, { ...props, disabled: true }));
    await edit();
    expect(props.onChange).not.toHaveBeenCalled();
    view.rerender(createElement(MetadataMarkdownEditor, { ...props, markdown: 'Replacement' }));
    expect(screen.getByRole('textbox')).toBe(field);
    expect(field.textContent).toBe('Replacement');
    await edit();
    expect(props.onChange).toHaveBeenCalledExactlyOnceWith('Changed');
});
