import { useContentRuntime } from '@signalsafe/content-editor-react/ContentRuntime';
import { act, cleanup, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlideInteractionProvider } from '@signalsafe/slide-editor-react/SlideInteractions';

afterEach(cleanup);

it('provides safe no-op behavior when content renders outside an interaction session', () => {
    const { result } = renderHook(useContentRuntime);
    expect(result.current.authoring).toBe(false);
    expect(result.current.state).toEqual({});
    expect(result.current.update('missing', { open: true })).toBeUndefined();
    expect(result.current.execute({ action: 'next-slide' })).toBeUndefined();
});

it('keeps context identity stable while preserving action, navigation and reset semantics', () => {
    const navigate = vi.fn();
    let props = {
        resetKey: 0,
        authoring: false,
        onNavigate: navigate,
        blocks: [{ props: { id: 'initial', defaultOpen: true } }, { props: { id: 'plain' } }],
    };
    function Wrapper({ children }: Readonly<{ children: ReactNode }>) {
        return <SlideInteractionProvider {...props}>{children}</SlideInteractionProvider>;
    }
    const { result, rerender } = renderHook(useContentRuntime, { wrapper: Wrapper });
    const initial = result.current;
    expect(initial.state).toEqual({ initial: { open: true } });
    rerender();
    expect(result.current).toBe(initial);
    act(() => {
        result.current.execute({});
        result.current.execute({ action: 'none', targetId: 'unused' });
        result.current.execute({ action: 'select-tab', targetId: 'tabs' });
    });
    expect(result.current).toBe(initial);
    act(() =>
        result.current.execute({ action: 'select-tab', targetId: 'tabs', targetKey: 'second' }),
    );
    expect(result.current.state.tabs).toEqual({ selected: 'second' });
    act(() => result.current.execute({ action: 'show', targetId: 'tabs' }));
    expect(result.current.state.tabs).toEqual({ selected: 'second', open: true });
    act(() => result.current.execute({ action: 'hide', targetId: 'tabs' }));
    expect(result.current.state.tabs.open).toBe(false);
    act(() => result.current.execute({ action: 'toggle', targetId: 'new' }));
    expect(result.current.state.new).toEqual({ open: true });
    act(() => result.current.execute({ action: 'toggle', targetId: 'new' }));
    expect(result.current.state.new).toEqual({ open: false });
    act(() => {
        result.current.execute({ action: 'next-slide' });
        result.current.execute({ action: 'previous-slide' });
    });
    expect(navigate.mock.calls).toEqual([['next'], ['previous']]);
    props = { ...props, authoring: true };
    rerender();
    const prior = result.current.state;
    act(() => result.current.execute({ action: 'show', targetId: 'new' }));
    expect(result.current.state).toBe(prior);
    props = { ...props, resetKey: 1, blocks: [{ props: { id: 'initial', defaultOpen: false } }] };
    rerender();
    expect(result.current.state).toEqual({ initial: { open: false } });
});

it('resets an empty session without requiring authored defaults or a navigation callback', () => {
    let resetKey = 0;
    function Wrapper({ children }: Readonly<{ children: ReactNode }>) {
        const blocks = [{ props: { id: 'invalid-default', defaultOpen: 'unsupported' } }];
        return (
            <SlideInteractionProvider resetKey={resetKey} blocks={blocks}>
                {children}
            </SlideInteractionProvider>
        );
    }
    const { result, rerender } = renderHook(useContentRuntime, { wrapper: Wrapper });
    act(() => result.current.execute({ action: 'next-slide' }));
    act(() => result.current.update('transient', { selected: 'one' }));
    expect(result.current.state.transient).toEqual({ selected: 'one' });
    resetKey = 1;
    rerender();
    expect(result.current.state).toEqual({});
});
it('exposes slide-boundary readiness independently from ordinary component actions', () => {
    let allowed = false;
    function Wrapper({ children }: Readonly<{ children: ReactNode }>) {
        return <SlideInteractionProvider canNavigate={{ next: allowed, previous: allowed }}>{children}</SlideInteractionProvider>;
    }
    const { result, rerender } = renderHook(useContentRuntime, { wrapper: Wrapper });
    expect(result.current.canExecute?.({ action: 'next-slide' })).toBe(false);
    expect(result.current.canExecute?.({ action: 'previous-slide' })).toBe(false);
    expect(result.current.canExecute?.({ action: 'toggle' })).toBe(true);
    allowed = true;rerender();
    expect(result.current.canExecute?.({ action: 'next-slide' })).toBe(true);
    expect(result.current.canExecute?.({ action: 'previous-slide' })).toBe(true);
    act(() => result.current.execute({ action: 'previous-slide' }));
});
