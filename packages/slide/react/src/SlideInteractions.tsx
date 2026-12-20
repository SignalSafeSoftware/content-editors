import { useCallback, type ComponentProps, type ReactNode } from 'react';
import type { ContentAction } from '@signalsafe/content-editor-react/ContentRuntime';
import { ContentInteractionProvider } from '@signalsafe/content-editor-react/ContentInteractionProvider';

type InteractionBlock = NonNullable<ComponentProps<typeof ContentInteractionProvider>['blocks']>[number];
type SlideBlockProps = Pick<InteractionBlock['props'], 'id' | 'parentId' | 'eventKey'>;

/** Slides adapt navigation and playback to the generic content interaction session. */
export function SlideInteractionProvider({children, onNavigate, canNavigate, ...session}: Readonly<{
    children: ReactNode;
    authoring?: boolean;
    resetKey?: string | number;
    playbackActive?: boolean;
    onNavigate?: (direction: 'next' | 'previous') => void;
    canNavigate?: Readonly<{ next: boolean; previous: boolean }>;
    blocks?: readonly Readonly<{ type?: string; props: SlideBlockProps }>[];
    selectedId?: string;
}>) {
    const handleAction = useCallback((action: ContentAction) => {
        if (action.action === 'next-slide') onNavigate?.('next');
        if (action.action === 'previous-slide') onNavigate?.('previous');
    }, [onNavigate]);
    const next = canNavigate?.next;
    const previous = canNavigate?.previous;
    const canExecute = useCallback((action: ContentAction) => {
        if (action.action === 'next-slide') return next !== false;
        if (action.action === 'previous-slide') return previous !== false;
        return true;
    },
    [next, previous]);
    return <ContentInteractionProvider {...session} onAction={handleAction} canExecute={canExecute}>
        {children}
    </ContentInteractionProvider>;
}
