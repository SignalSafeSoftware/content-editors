import type { CanvasConfig as Config, CanvasData as Data } from '../../../../src/editor/canvas/ContentEditor';
import { cleanup, render, screen } from '@testing-library/react';
import { expectRenderError } from '../../../support/editor/expectRenderError';
import { afterEach, expect, it, vi } from 'vitest';
import { ContentEditor, useContentEditor } from "../../../../src/editor/canvas/ContentEditor";

const engine = vi.fn();
function Boundary() {
    engine(useContentEditor().data);
    return <output aria-label="Engine mounted">Ready</output>;
}
afterEach(() => { cleanup(); engine.mockClear(); });
type BoundaryRoot = { title?: string; metadata?: Record<string, string> };
type BoundaryComponents = Record<string, never>;
const config: Config<BoundaryComponents, BoundaryRoot> = { components: {}, root: { render: Boundary } };
const valid: Data<BoundaryComponents, BoundaryRoot> = { root: { props: { title: 'Valid' } }, content: [] };
const invalid: Data<BoundaryComponents, BoundaryRoot> = { root: { props: { metadata: { '2e1': 'Stored metadata' } } }, content: [] };

function expectBoundaryError(action: () => void) {
    expectRenderError(action, new TypeError('expected a literal, nonnumeric object key'), 'ContentEditor');
}

it('rejects invalid initial data before mounting the engine', () => {
    expectBoundaryError(() => render(<ContentEditor config={config} data={invalid} selectedId="" onChange={vi.fn()} onSelect={vi.fn()} />));
    expect(engine).not.toHaveBeenCalled();
});

it('rejects controlled updates before the engine sees them and accepts corrected input', () => {
    const view = render(<ContentEditor config={config} data={valid} selectedId="" onChange={vi.fn()} onSelect={vi.fn()} />);
    expect(screen.getByLabelText('Engine mounted')).toHaveTextContent('Ready');
    engine.mockClear();
    expectBoundaryError(() => view.rerender(<ContentEditor config={config} data={invalid} selectedId="" onChange={vi.fn()} onSelect={vi.fn()} />));
    expect(engine).not.toHaveBeenCalled();
    render(<ContentEditor config={config} data={valid} selectedId="" onChange={vi.fn()} onSelect={vi.fn()} />);
    expect(engine).toHaveBeenCalledWith(valid);
});

it('rejects missing renderers and access to editor controls outside a canvas', () => {
    expectRenderError(() => render(<Boundary />),new Error('A content renderer requires ContentEditor.'),'Boundary');
    const data = {root:{},content:[{type:'Unknown',props:{id:'one'}}]};
    expectRenderError(() => render(<ContentEditor config={{components:{}}} data={data} selectedId="" onChange={vi.fn()} onSelect={vi.fn()} />),new TypeError('Missing content renderer for Unknown'),'CanvasSurface');
});
