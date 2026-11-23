import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { PuckSlideEditor } from '../src/PuckSlideEditor';
import { createBootstrapBlock } from '../src/bootstrapRegistry';
import { createSlideDocument } from '../src/slideDocument';
import type { PuckSlideData } from '../src/slideCanvasTypes';
afterEach(cleanup);
function editor(data: PuckSlideData, onChange: (next: PuckSlideData) => void) {
    return (
        <PuckSlideEditor
            data={data}
            onChange={onChange}
            editing
            timeMs={0}
            transition="none"
            simulator={null}
            addOpen={false}
            onCloseAdd={() => {}}
            slideId="external-host"
            simulatorEventsRef={() => {}}
            slideSelectionKey={0}
            narrationSettingsRef={() => {}}
            settings={null}
            inspectorTarget={null}
            treeTarget={null}
        />
    );
}
it.each(['remove', 'convert'] as const)(
    'discards stale Bootstrap engine rendering when its host externally changes the component: %s',
    async (action) => {
        const document = createSlideDocument();
        const slide = document.lesson.slides[0];
        if (!slide) throw new Error('Missing slide');
        const data = document.content[slide.id];
        if (!data) throw new Error('Missing content');
        const badge = createBootstrapBlock('Badge', 'external-component');
        badge.props.text = 'Previous badge';
        data.content = [badge];
        const changes = vi.fn();
        const view = render(editor(data, changes));
        expect(screen.getByText('Previous badge')).toBeVisible();
        const next: PuckSlideData = {
            ...data,
            content:
                action === 'remove'
                    ? []
                    : [
                          {
                              type: 'Heading',
                              props: { id: 'external-component', text: 'Converted heading' },
                          },
                      ],
        };
        view.rerender(editor(next, changes));
        await waitFor(() => expect(screen.queryByText('Previous badge')).not.toBeInTheDocument());
        if (action === 'convert')
            expect(await screen.findByRole('heading', { name: 'Converted heading' })).toBeVisible();
        expect(changes).not.toHaveBeenCalled();
    },
);

it('selects an interleaved nested component without rewriting the saved flat document', async () => {
    const data: PuckSlideData = {
        root: {
            props: {
                title: 'Interleaved',
                simulator: { visible: false, position: 'right', size: 'medium' },
            },
        },
        content: [
            { type: 'Row', props: { id: 'row', gap: 3, alignment: 'start' } },
            { type: 'Column', props: { id: 'left', parentId: 'row', width: 6, mobileWidth: 12 } },
            { type: 'Column', props: { id: 'right', parentId: 'row', width: 6, mobileWidth: 12 } },
            { type: 'Heading', props: { id: 'left-heading', parentId: 'left', text: 'Left heading' } },
            { type: 'Heading', props: { id: 'right-heading', parentId: 'right', text: 'Right heading' } },
        ],
    };
    const before = structuredClone(data);
    const changes = vi.fn();
    render(editor(data, changes));
    fireEvent.click(screen.getByRole('heading', { name: 'Right heading' }));
    await waitFor(() =>
        expect(screen.getByRole('heading', { name: 'Right heading' }).closest('[data-block-id]'))
            .toHaveAttribute('data-selected', 'true'),
    );
    expect(changes).not.toHaveBeenCalled();
    expect(data).toEqual(before);
});
