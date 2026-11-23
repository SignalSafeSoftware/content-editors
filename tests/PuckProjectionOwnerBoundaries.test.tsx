import { cleanup, render, screen, waitFor } from '@testing-library/react';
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
