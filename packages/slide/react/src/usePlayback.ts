import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export function usePlayback(
    durationMs: number,
    slideId: string,
    narrationBusy = false,
    onComplete?: () => void
) {
    const [timeMs, setTimeMs] = useState(0);
    const [requestedPlaying, setRequestedPlaying] = useState(false);
    const [completed, setCompleted] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [revision, setRevision] = useState(1);
    const [context, setContext] = useState({ durationMs, slideId });
    const contextChanged = !Object.is(context.durationMs, durationMs) || context.slideId !== slideId;
    if (contextChanged) {
        setContext({ durationMs, slideId });
        setTimeMs(0);
        setRequestedPlaying(false);
        setCompleted(false);
        setRevision(current => current + 1);
    }
    const playing = requestedPlaying && !completed;
    if (!contextChanged && playing && timeMs >= durationMs && !narrationBusy) setCompleted(true);
    const complete = useRef(onComplete);
    const position = useRef({ timeMs, narrationBusy });
    const anchor = useRef<number | null>(null);
    useLayoutEffect(() => {
        complete.current = onComplete;
        position.current = { timeMs, narrationBusy };
    }, [onComplete, timeMs, narrationBusy]);
    useLayoutEffect(() => { anchor.current = null; }, [slideId, durationMs]);
    const pause = useCallback(() => {
        setRequestedPlaying(false);
        anchor.current = null;
    }, []);
    const seek = useCallback(
        (next: number) => {
            setRequestedPlaying(false);
            setCompleted(false);
            setTimeMs(Math.max(0, Math.min(durationMs, next)));
            setRevision((current) => current + 1);
            anchor.current = null;
        },
        [durationMs]
    );
    useEffect(() => {
        const visibility = () => {
            if (document.hidden) pause();
        };
        document.addEventListener('visibilitychange', visibility);
        return () => document.removeEventListener('visibilitychange', visibility);
    }, [pause]);
    useEffect(() => {
        if (!playing) return;
        let frame = 0;
        const tick = (now: number) => {
            const delta = anchor.current === null ? 0 : now - anchor.current;
            anchor.current = now;
            setTimeMs((current) => Math.min(durationMs, current + delta * speed));
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => {
            cancelAnimationFrame(frame);
            anchor.current = null;
        };
    }, [durationMs, playing, speed]);
    useEffect(() => {
        if (completed) complete.current?.();
    }, [completed]);
    const play = useCallback(() => {
        if (position.current.timeMs >= durationMs && !position.current.narrationBusy) seek(0);
        setCompleted(false);
        setRequestedPlaying(true);
    }, [durationMs, seek]);
    return { timeMs, playing, speed, revision, pause, seek, setSpeed, play };
}

/** Presentation state supplied to content renderers, including the shared narration volume. */
export type SlidePlaybackState = ReturnType<typeof usePlayback> & Readonly<{ volume: number }>;
