import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { InteractiveBootstrapBlock } from '../src/InteractiveBootstrapBlocks';
import { SlideInteractionProvider, useSlideInteractions } from '../src/SlideInteractions';
import { createBootstrapBlock } from '../src/bootstrapRegistry';

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
});

it('keeps captioned raw carousel drafts usable without media queries, autoplay or navigation controls', () => {
    vi.stubGlobal('matchMedia', undefined);
    render(
        <SlideInteractionProvider>
            <InteractiveBootstrapBlock
                block={{
                    type: 'Carousel',
                    props: { id: 'carousel', controls: false, indicators: false },
                }}
                shared={{}}
            >
                <InteractiveBootstrapBlock
                    block={{
                        type: 'CarouselItem',
                        props: {
                            id: 'item',
                            parentId: 'carousel',
                            eventKey: 'one',
                            title: 'One',
                            caption: 'Saved caption',
                        },
                    }}
                    shared={{}}
                >
                    Slide content
                </InteractiveBootstrapBlock>
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    expect(screen.getByText('Saved caption')).toBeVisible();
    expect(screen.getByRole('group', { name: 'Carousel navigation' })).toBeEmptyDOMElement();
    expect(screen.queryByRole('button', { name: 'Pause slideshow' })).not.toBeInTheDocument();
});

it('deduplicates identical unfinished tab keys and retains the empty-key draft when selected', async () => {
    render(
        <SlideInteractionProvider authoring>
            <InteractiveBootstrapBlock block={createBootstrapBlock('Tabs', 'tabs')} shared={{}}>
                {['First draft', 'Second draft'].map((title, index) => (
                    <InteractiveBootstrapBlock
                        key={title}
                        block={{
                            type: 'Tab',
                            props: { id: `tab-${index}`, parentId: 'tabs', eventKey: '', title },
                        }}
                        shared={{}}
                    >
                        {title} panel
                    </InteractiveBootstrapBlock>
                ))}
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    await waitFor(() => expect(screen.getAllByRole('tab')).toHaveLength(1));
    fireEvent.click(screen.getByRole('tab', { name: 'First draft' }));
    expect(screen.getByRole('tab', { name: 'First draft' })).toHaveAttribute(
        'aria-selected',
        'true',
    );
    expect(screen.getByText('Second draft panel')).toBeVisible();
});

it('preserves fallback grouping, outlined links and reveal state through the public renderer', () => {
    const link = createBootstrapBlock('Button', 'link');
    Object.assign(link.props, {
        text: 'External reference',
        action: 'link',
        href: 'https://example.test/reference',
        newWindow: true,
        outline: true,
    });
    const toggle = createBootstrapBlock('Button', 'toggle');
    Object.assign(toggle.props, { text: 'Show details', action: 'toggle', targetId: 'details' });
    render(
        <SlideInteractionProvider>
            <InteractiveBootstrapBlock
                block={{ type: 'Group', props: { id: 'group' } }}
                shared={{}}
            >
                Group content
            </InteractiveBootstrapBlock>
            <InteractiveBootstrapBlock
                block={{ type: 'ButtonGroup', props: { id: 'buttons' } }}
                shared={{}}
            />
            <InteractiveBootstrapBlock block={link} shared={{}} />
            <InteractiveBootstrapBlock
                block={{
                    type: 'Button',
                    props: { id: 'missing-link', text: 'Unfinished link', action: 'link' },
                }}
                shared={{}}
            />
            <InteractiveBootstrapBlock block={toggle} shared={{}} />
            <InteractiveBootstrapBlock
                block={{ type: 'Reveal', props: { id: 'details' } }}
                shared={{}}
            >
                Hidden details
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    expect(screen.getByText('Group content').tagName).toBe('DIV');
    const anchor = screen.getByText('External reference');
    expect(anchor).toHaveAttribute('href', 'https://example.test/reference');
    expect(anchor).toHaveAttribute('target', '_blank');
    expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
    expect(anchor).toHaveClass('btn-outline-primary');
    expect(screen.getByRole('button', { name: 'Unfinished link' })).not.toHaveAttribute('href');
    const button = screen.getByRole('button', { name: 'Show details' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('Hidden details')).not.toBeVisible();
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Hidden details')).toBeVisible();
});

it('opens a start-placed tooltip and a title-free popover with an accessible fallback trigger', async () => {
    const tooltip = createBootstrapBlock('Tooltip', 'tooltip');
    tooltip.props.placement = 'start';
    tooltip.props.text = 'Start placement explanation';
    const view = render(
        <SlideInteractionProvider>
            <InteractiveBootstrapBlock block={tooltip} shared={{}} />
        </SlideInteractionProvider>,
    );
    fireEvent.focus(screen.getByRole('button', { name: 'More information' }));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Start placement explanation');
    view.unmount();
    render(
        <SlideInteractionProvider>
            <InteractiveBootstrapBlock
                block={{
                    type: 'Popover',
                    props: { id: 'popover', text: 'Title-free details', title: '' },
                }}
                shared={{}}
            />
        </SlideInteractionProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'More information' }));
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Title-free details');
});

function ToastState() {
    const runtime = useSlideInteractions();
    return (
        <output aria-label="Toast state">
            {runtime.state.toast?.open === false ? 'closed' : 'open'}
        </output>
    );
}

function MissingCarouselSelection() {
    const runtime = useSlideInteractions();
    return (
        <button
            onClick={() =>
                runtime.execute({
                    action: 'select-tab',
                    targetId: 'carousel',
                    targetKey: 'removed-item',
                })
            }
        >
            Restore missing saved item
        </button>
    );
}

it('falls back from a removed requested carousel item and keeps controls and captured timers bounded', () => {
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
    const parent = createBootstrapBlock('Carousel', 'carousel');
    parent.props.interval = 1000;
    const view = render(
        <SlideInteractionProvider playbackActive>
            <MissingCarouselSelection />
            <InteractiveBootstrapBlock block={parent} shared={{}}>
                {['first', 'second'].map((key) => (
                    <InteractiveBootstrapBlock
                        key={key}
                        block={{
                            type: 'CarouselItem',
                            props: { id: key, parentId: 'carousel', eventKey: key, title: key },
                        }}
                        shared={{}}
                    >
                        {key} panel
                    </InteractiveBootstrapBlock>
                ))}
            </InteractiveBootstrapBlock>
        </SlideInteractionProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Restore missing saved item' }));
    expect(screen.getByText('first panel').closest('.carousel-item')).toHaveClass('active');
    fireEvent.click(screen.getByRole('button', { name: 'Previous slide' }));
    expect(screen.getByText('second panel').closest('.carousel-item')).toHaveClass('active');
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByText('first panel').closest('.carousel-item')).toHaveClass('active');
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByText('second panel').closest('.carousel-item')).toHaveClass('active');
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
});

it('autohides a learner toast only while playback is active', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const toast = createBootstrapBlock('Toast', 'toast');
    Object.assign(toast.props, {
        title: 'Timed notice',
        defaultOpen: true,
        autohide: true,
        delay: 1000,
    });
    const view = render(
        <SlideInteractionProvider playbackActive={false}>
            <InteractiveBootstrapBlock block={toast} shared={{}}>
                Notice content
            </InteractiveBootstrapBlock>
            <ToastState />
        </SlideInteractionProvider>,
    );
    act(() => vi.advanceTimersByTime(1500));
    expect(screen.getByRole('status', { name: 'Toast state' })).toHaveTextContent('open');
    view.rerender(
        <SlideInteractionProvider playbackActive>
            <InteractiveBootstrapBlock block={toast} shared={{}}>
                Notice content
            </InteractiveBootstrapBlock>
            <ToastState />
        </SlideInteractionProvider>,
    );
    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole('status', { name: 'Toast state' })).toHaveTextContent('closed');
});
