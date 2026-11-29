import { useCallback, useEffect, useRef, useState } from 'react';

export function usePlayback(
    durationMs: number,
    slideId: string,
    narrationBusy = false,
    onComplete?: () => void
) {
    const [timeMs, setTimeMs] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [revision, setRevision] = useState(0);
    const complete = useRef(onComplete);
    complete.current = onComplete;
    const anchor = useRef<number | null>(null);
    const pause = useCallback(() => {
        setPlaying(false);
        anchor.current = null;
    }, []);
    const seek = useCallback(
        (next: number) => {
            setPlaying(false);
            setTimeMs(Math.max(0, Math.min(durationMs, next)));
            setRevision((current) => current + 1);
            anchor.current = null;
        },
        [durationMs]
    );
    useEffect(() => {
        seek(0);
    }, [slideId, seek]);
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
        if (playing && timeMs >= durationMs && !narrationBusy) {
            pause();
            complete.current?.();
        }
    }, [timeMs, durationMs, narrationBusy, playing, pause]);
    const position = useRef({ timeMs, narrationBusy });
    position.current = { timeMs, narrationBusy };
    const play = useCallback(() => {
        if (position.current.timeMs >= durationMs && !position.current.narrationBusy) seek(0);
        setPlaying(true);
    }, [durationMs, seek]);
    return {
        timeMs,
        playing,
        speed,
        revision,
        pause,
        seek,
        setSpeed,
        play,
    };
}

/** Presentation state supplied to content renderers, including the shared narration volume. */
export type SlidePlaybackState = ReturnType<typeof usePlayback> & Readonly<{ volume: number }>;
