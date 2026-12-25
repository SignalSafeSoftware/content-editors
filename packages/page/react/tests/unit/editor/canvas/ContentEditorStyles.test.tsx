import type { CanvasConfig as Config, CanvasData as Data } from '../../../../src/editor/canvas/ContentEditor';
import { act, cleanup, render } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, expect, it } from 'vitest';
import { ContentEditor } from "../../../../src/editor/canvas/ContentEditor";

const config: Config = { components: {} };
const data: Data = { root: { props: {} }, content: [] };
function Canvas() {
    return <ContentEditor config={config} data={data} selectedId="" onSelect={() => {}} onChange={() => {}} />;
}
afterEach(cleanup);
const styleSelector = 'style[data-puck-style-source="puck"][data-puck-style-id="ui-default"]';

it('retains the content styles without importing vendor styles', () => {
    const styles = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), "../../../../src/content-editor.css"), 'utf8');
    expect(styles).not.toContain('@puckeditor/core/puck.css');
    expect(styles).toContain("@import './content-workspace.css'");
    expect(styles).toContain('.content-text-editor');
});

it('mounts independent canvases without injecting global style tags', async () => {
    const first = render(<Canvas />);
    const second = render(<Canvas />);
    expect(document.head.querySelector(styleSelector)).toBeNull();
    const count = () => document.querySelectorAll('[data-canvas-slot="content"]').length;
    expect(count()).toBe(2);
    await act(async () => { first.unmount(); });
    expect(count()).toBe(1);
    await act(async () => { second.unmount(); });
    expect(count()).toBe(0);
    expect(document.head.querySelector(styleSelector)).toBeNull();
    const remounted = render(<Canvas />);
    expect(count()).toBe(1);
    await act(async () => { remounted.unmount(); });
    expect(document.head.querySelector(styleSelector)).toBeNull();
});
