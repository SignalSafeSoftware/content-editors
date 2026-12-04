import { useEffect, useRef, useState } from 'react';
import type { Slide } from './deck';
import { findOutlineElement } from '@signalsafe/content-editor-react/collectionNavigation';
import { usePlayback } from './usePlayback';

/** Selection, focus and continuous playback shared by slide-authoring workspaces. */
export function useSlideWorkspace<S extends Slide>(slides: readonly S[], readOnly = false, onPreviewChange?: (preview: boolean) => void, options: Readonly<{ selection?: 'index' | 'identity'; advanceOnComplete?: boolean }> = {}) {
    const [requestedIndex, setRequestedIndex] = useState(0);
    const [requestedId, setRequestedId] = useState(slides[0]?.id);
    const identityIndex = slides.findIndex(slide => slide.id === requestedId);
    const fallbackIndex = slides[requestedIndex] ? requestedIndex : 0;
    const index = options.selection === 'identity' ? Math.max(0, identityIndex) : fallbackIndex;
    const root = useRef<HTMLElement>(null);
    const focusSlide = useRef<string | undefined>(undefined);
    const collectionFocus = useRef<'row' | 'inspector' | 'child'>('row');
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
    const requestSlideFocus = (id: string, target: 'row' | 'inspector' | 'child' = 'row') => {
        focusSlide.current = id; collectionFocus.current = target;
    };
    return { index, root, requestSlideFocus, moveAnnouncement, setMoveAnnouncement,
        addOpen, setAddOpen, preview, changePreview, overview, setOverview, continuous, setContinuous,
        selection, expanded, setExpanded, inspector, setInspector, tree, setTree, volume, setVolume,
        setBusy, playback, setRequestedIndex, setRequestedId, select, openComponentPicker, editing: !readOnly && !preview };
}
