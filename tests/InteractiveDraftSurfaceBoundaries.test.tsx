import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import {
    InteractiveBootstrapBlock,
    type InteractiveBlock,
} from '../src/InteractiveBootstrapBlocks';
import { SlideInteractionProvider } from '../src/SlideInteractions';
import { createBootstrapBlock } from '../src/bootstrapRegistry';
afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});
it('renders authoring hints and overlays inline without learner-only dialogs', () => {
    const blocks: InteractiveBlock[] = [
        { type: 'Tooltip', props: { id: 'tooltip', text: 'Tooltip explanation' } },
        {
            type: 'Popover',
            props: { id: 'popover', text: 'Popover explanation', title: 'Popover title' },
        },
        { type: 'Modal', props: { id: 'modal', title: 'Modal authoring' } },
        { type: 'Offcanvas', props: { id: 'offcanvas', title: 'Offcanvas authoring' } },
        { type: 'Dropdown', props: { id: 'dropdown', text: 'Dropdown authoring' } },
        { type: 'Toast', props: { id: 'toast', title: 'Toast authoring' } },
    ];
    render(
        <SlideInteractionProvider authoring>
            {blocks.map((block) => (
                <InteractiveBootstrapBlock key={block.props.id} block={block} shared={{}}>
                    <p>{block.props.id} child</p>
                </InteractiveBootstrapBlock>
            ))}
        </SlideInteractionProvider>,
    );
    expect(screen.getByText('Tooltip explanation')).toBeVisible();
    expect(screen.getByText('Popover explanation')).toBeVisible();
    for (const title of ['Modal authoring', 'Offcanvas authoring', 'Dropdown authoring'])
        expect(screen.getByRole('heading', { name: title })).toBeVisible();
    expect(screen.getByText('Toast authoring')).toBeVisible();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
it('retains optional raw media sources, native textarea controls and authoring link restrictions', () => {
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const blocks: InteractiveBlock[] = [
        { type: 'Video', props: { id: 'video' } },
        { type: 'Audio', props: { id: 'audio' } },
        { type: 'Embed', props: { id: 'embed', title: 'Empty embed' } },
        {
            type: 'PracticeInput',
            props: { id: 'input', label: 'Write response', type: 'textarea' },
        },
        { type: 'BreadcrumbItem', props: { id: 'breadcrumb', text: 'Current location' } },
        { type: 'Button', props: { id: 'button', text: 'Reveal details', targetId: 'details' } },
    ];
    const view = render(
        <SlideInteractionProvider authoring>
            {blocks.map((block) => (
                <InteractiveBootstrapBlock key={block.props.id} block={block} shared={{}} />
            ))}
        </SlideInteractionProvider>,
    );
    expect(screen.getByRole('textbox', { name: 'Write response' }).tagName).toBe('TEXTAREA');
    expect(view.container.querySelector('video')).not.toHaveAttribute('src');
    expect(view.container.querySelector('audio')).not.toHaveAttribute('src');
    expect(screen.getByTitle('Empty embed')).not.toHaveAttribute('src');
    expect(screen.getByRole('button', { name: 'Reveal details' })).not.toHaveAttribute(
        'aria-expanded',
    );
    expect(screen.getByText('Current location')).toHaveAttribute('href', '#');
});
it('selects an explicitly requested compound tab and renders title-free authoring items safely', async () => {
    const tabs = createBootstrapBlock('Tabs', 'tabs');
    tabs.props.defaultActiveKey = 'second';
    render(
        <SlideInteractionProvider authoring>
            <InteractiveBootstrapBlock block={tabs} shared={{}}>
                <InteractiveBootstrapBlock
                    block={{
                        type: 'Tab',
                        props: { id: 'first', parentId: 'tabs', eventKey: 'first' },
                    }}
                    shared={{}}
                >
                    First panel
                </InteractiveBootstrapBlock>
                <InteractiveBootstrapBlock
                    block={{
                        type: 'Tab',
                        props: {
                            id: 'second',
                            parentId: 'tabs',
                            eventKey: 'second',
                            title: 'Second',
                        },
                    }}
                    shared={{}}
                >
                    Second panel
                </InteractiveBootstrapBlock>
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    await waitFor(() =>
        expect(screen.getByRole('tab', { name: 'Second' })).toHaveAttribute(
            'aria-selected',
            'true',
        ),
    );
    expect(screen.getByText('First panel')).toBeVisible();
});
it('keeps a learner fullscreen dialog and offcanvas usable without host class names', async () => {
    const modal = createBootstrapBlock('Modal', 'modal');
    modal.props.defaultOpen = true;
    modal.props.size = 'fullscreen';
    modal.props.title = 'Fullscreen details';
    const offcanvas = createBootstrapBlock('Offcanvas', 'offcanvas');
    offcanvas.props.defaultOpen = true;
    offcanvas.props.title = 'Side details';
    const view = render(
        <SlideInteractionProvider>
            <InteractiveBootstrapBlock block={modal} shared={{}}>
                Modal content
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    expect(await screen.findByRole('dialog', { name: 'Fullscreen details' })).toHaveClass('modal');
    expect(screen.getByText('Modal content').closest('.modal-content')?.parentElement).toHaveClass(
        'modal-fullscreen',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    view.rerender(
        <SlideInteractionProvider resetKey="offcanvas">
            <InteractiveBootstrapBlock block={offcanvas} shared={{}}>
                Offcanvas content
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    expect(await screen.findByRole('dialog', { name: 'Side details' })).toBeVisible();
    expect(screen.getByText('Offcanvas content')).toHaveClass('lesson-slide');
});
