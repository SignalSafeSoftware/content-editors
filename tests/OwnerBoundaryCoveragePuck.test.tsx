import { createUsePuck, type Config } from '@puckeditor/core';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { BOOTSTRAP_BLOCK_TYPES } from '../src/bootstrapRegistry';
import { InteractiveSlideCanvas } from '../src/PuckCanvasAdapter';
import type {
    PuckSlideData,
    SlideCanvasComponents,
    SlideCanvasRootProps,
} from '../src/slideCanvasTypes';

type CanvasConfig = Config<SlideCanvasComponents, SlideCanvasRootProps>;
const useCanvas = createUsePuck<CanvasConfig>();

/** Real host controls use Puck's supported UI command API, never mocked hook state. */
function SelectionControls() {
    const api = useCanvas((value) => value);
    return (
        <>
            <button
                onClick={(event) => {
                    event.stopPropagation();
                    api.dispatch({
                        type: 'setUi',
                        ui: { itemSelector: api.getSelectorForId('heading') ?? null },
                        recordHistory: false,
                    });
                }}
            >
                Select engine heading
            </button>
            <button
                onClick={(event) => {
                    event.stopPropagation();
                    api.dispatch({
                        type: 'setUi',
                        ui: { itemSelector: null },
                        recordHistory: false,
                    });
                }}
            >
                Clear engine selection
            </button>
            <output aria-label="Engine selection">{api.selectedItem?.props.id ?? 'none'}</output>
        </>
    );
}

const kinds = [
    ...BOOTSTRAP_BLOCK_TYPES,
    'Row',
    'Column',
    'Heading',
    'Paragraph',
    'Callout',
    'Image',
] as const;
// The registry plus the six closed core kinds cover every SlideCanvasComponents key.
const components: Partial<CanvasConfig['components']> = Object.fromEntries(
    kinds.map((kind) => [
        kind,
        {
            render: ({ id }: Readonly<{ id: string }>) => <div data-block-id={id}>{id}</div>,
        },
    ]),
);
const config: CanvasConfig = {
    components: components as CanvasConfig['components'],
    root: {
        render: ({ children }) => (
            <div>
                <SelectionControls />
                {children}
            </div>
        ),
    },
};

afterEach(cleanup);

it('keeps the host simulator selection when real Puck item selection is cleared', async () => {
    const selected = vi.fn();
    const data: PuckSlideData = {
        root: {
            props: {
                title: 'Selection',
                simulator: { visible: true, position: 'right', size: 'medium' },
            },
        },
        content: [{ type: 'Heading', props: { id: 'heading', text: 'Heading' } }],
    };
    render(
        <InteractiveSlideCanvas
            data={data}
            config={config}
            selectedId="__simulator__"
            onSelect={selected}
            onChange={vi.fn()}
        />,
    );
    expect(screen.getByRole('status', { name: 'Engine selection' })).toHaveTextContent('none');
    fireEvent.click(screen.getByRole('button', { name: 'Select engine heading' }));
    await waitFor(() => expect(selected).toHaveBeenLastCalledWith('heading'));
    expect(screen.getByRole('status', { name: 'Engine selection' })).toHaveTextContent('heading');
    selected.mockClear();
    fireEvent.click(screen.getByRole('button', { name: 'Clear engine selection' }));
    await waitFor(() =>
        expect(screen.getByRole('status', { name: 'Engine selection' })).toHaveTextContent('none'),
    );
    expect(selected).not.toHaveBeenCalled();
});
