import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { Slide } from './deck';
import { findOutlineElement } from '@signalsafe/content-editor-react/collectionNavigation';
import { usePlayback } from './usePlayback';

type SlideFocusTarget = 'row' | 'inspector' | 'child';

/** Stable state/actions shared by the workspace and its narrow consumers. */
export interface SlideWorkspaceState<S extends Slide = Slide> {
    index: number;
    root: { readonly current: HTMLElement | null };
    requestSlideFocus: (id: string, target?: SlideFocusTarget) => void;
    moveAnnouncement: string;
    setMoveAnnouncement: Dispatch<SetStateAction<string>>;
    addOpen: boolean;
    setAddOpen: Dispatch<SetStateAction<boolean>>;
    preview: boolean;
    changePreview: (value: boolean) => void;
    overview: boolean;
    setOverview: Dispatch<SetStateAction<boolean>>;
    continuous: boolean;
    setContinuous: Dispatch<SetStateAction<boolean>>;
    selection: number;
    expanded: boolean;
    setExpanded: Dispatch<SetStateAction<boolean>>;
    inspector: HTMLElement | null;
    setInspector: Dispatch<SetStateAction<HTMLElement | null>>;
    tree: HTMLElement | null;
    setTree: Dispatch<SetStateAction<HTMLElement | null>>;
    volume: number;
    setVolume: Dispatch<SetStateAction<number>>;
    setBusy: Dispatch<SetStateAction<boolean>>;
    playback: ReturnType<typeof usePlayback>;
    setRequestedIndex: Dispatch<SetStateAction<number>>;
    setRequestedId: Dispatch<SetStateAction<S['id'] | undefined>>;
    select: (position: number) => void;
    openComponentPicker: () => void;
    editing: boolean;
}

/** Selection, focus and continuous playback shared by slide-authoring workspaces. */
export function useSlideWorkspace<S extends Slide>(slides: readonly S[], readOnly = false, onPreviewChange?: (preview: boolean) => void, options: Readonly<{ selection?: 'index' | 'identity'; advanceOnComplete?: boolean }> = {}): SlideWorkspaceState<S> {
    const [requestedIndex, setRequestedIndex] = useState(0);
    const [requestedId, setRequestedId] = useState<S['id'] | undefined>(slides[0]?.id);
    const identityIndex = slides.findIndex(slide => slide.id === requestedId);
    const fallbackIndex = slides[requestedIndex] ? requestedIndex : 0;
    const index = options.selection === 'identity' ? Math.max(0, identityIndex) : fallbackIndex;
    const root = useRef<HTMLElement>(null);
    const focusSlide = useRef<string | undefined>(undefined);
    const collectionFocus = useRef<SlideFocusTarget>('row');
    const [moveAnnouncement, setMoveAnnouncement] = useState('');
    const [addOpen, setAddOpen] = useState(false);
    const [preview, setPreview] = useState(false);
    const changePreview = (value: boolean) => { setPreview(value); onPreviewChange?.(value); };
    const [overview, setOverview] = useState(false);
    const [continuous, setContinuous] = useState(false);
    const [selection, setSelection] = useState(0);
    const [expanded, setExpanded] = useState(true);
    const [inspector, setInspector] = useState<HTMLElement | null>(null);
    const [tree, setTree] = useState<HTMLElement | null>(null);
    const [busy, setBusy] = useState(false);
    const [volume, setVolume] = useState(1);
    const slide = slides[index];
    const playback = usePlayback(slide?.durationMs ?? 0, slide?.id ?? '', busy, () => {
        if (options.advanceOnComplete === false) return;
        if (index < slides.length - 1) { setRequestedIndex(index + 1); setRequestedId(slides[index + 1].id); }
        else setContinuous(false);
    });
    const play = playback.play;
    useEffect(() => { if (continuous) play(); }, [slide?.id, continuous, play]);
    useEffect(() => {
        if (!focusSlide.current) return;
        if (collectionFocus.current === 'row') {
            findOutlineElement(root.current, 'data-outline-collection', focusSlide.current)?.focus();
            focusSlide.current = undefined;
            return;
        }
        const target = collectionFocus.current;
        const frame = requestAnimationFrame(() => {
            if (target === 'inspector') inspector?.querySelector<HTMLElement>('input, textarea, select')?.focus();
            else {
                const child = tree?.querySelector<HTMLButtonElement>('[data-outline-block]');
                child?.click(); child?.focus();
            }
            focusSlide.current = undefined; collectionFocus.current = 'row';
        });
        return () => cancelAnimationFrame(frame);
    }, [slides, index, selection, inspector, tree]);
    const select = (position: number) => {
        if (options.selection === 'identity') { playback.pause(); setRequestedId(slides[position]?.id); return; }
        setContinuous(false); playback.pause(); playback.seek(0);
        setRequestedIndex(position); setExpanded(true); setSelection(value => value + 1);
    };
    const openComponentPicker = () => { playback.pause(); setExpanded(true); setAddOpen(true); };
    const requestSlideFocus = (id: string, target: SlideFocusTarget = 'row') => {
        focusSlide.current = id; collectionFocus.current = target;
    };
    return { index, root, requestSlideFocus, moveAnnouncement, setMoveAnnouncement,
        addOpen, setAddOpen, preview, changePreview, overview, setOverview, continuous, setContinuous,
        selection, expanded, setExpanded, inspector, setInspector, tree, setTree, volume, setVolume,
        setBusy, playback, setRequestedIndex, setRequestedId, select, openComponentPicker, editing: !readOnly && !preview };
}
