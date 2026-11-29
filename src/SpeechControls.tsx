import { createPortal } from 'react-dom';
import { useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from 'react';
import { narrationStart, type NarrationSegment } from './narration';

function narrationStatus(supported: boolean, enabled: boolean, status: string): string {
    if (!supported) return 'Text-to-speech unavailable; playback will run silently.';
    if (!enabled) return 'Narration off';
    return status;
}
type NarrationSession = Readonly<{
    current: MutableRefObject<Readonly<{ utterance: SpeechSynthesisUtterance; segment: NarrationSegment }> | null>;
    speechPaused: MutableRefObject<boolean>;
    processed: MutableRefObject<number>;
}>;
function invalidateChangedNarration(
    session: NarrationSession,
    synth: SpeechSynthesis,
    resolveText: ((segment: NarrationSegment) => string | undefined) | undefined,
    setSpokenText: (text: string) => void,
    onBusyChange: (busy: boolean) => void
): void {
    const { current, speechPaused, processed } = session;
    const active = current.current;
    const updatedText = active && resolveText?.(active.segment);
    if (!active || updatedText == null || updatedText === active.utterance.text) return;
    current.current = null;
    speechPaused.current = false;
    processed.current -= 1;
    synth.cancel();
    setSpokenText('');
    onBusyChange(false);
}
function pauseOrResumeNarration(
    session: NarrationSession,
    synth: SpeechSynthesis,
    playing: boolean,
    setStatus: (status: string) => void
): boolean {
    const { current, speechPaused } = session;
    if (!playing) {
        if (current.current && !speechPaused.current) {
            synth.pause();
            speechPaused.current = true;
            setStatus('Narration paused');
        }
        return true;
    }
    if (!current.current) return false;
    if (speechPaused.current) {
        synth.resume();
        speechPaused.current = false;
        setStatus('Reading slide');
    }
    return true;
}
function nextNarrationSegment(segments: readonly NarrationSegment[], processed: MutableRefObject<number>, timeMs: number) {
    let nextIndex = processed.current + 1;
    let segment = segments[nextIndex];
    while (segment && segment.atMs <= timeMs && segment.untilMs !== undefined && timeMs >= segment.untilMs) {
        processed.current = nextIndex;
        nextIndex++;
        segment = segments[nextIndex];
    }
    return { segment, nextIndex };
}
function beginNarration(
    session: NarrationSession,
    synth: SpeechSynthesis,
    next: SpeechSynthesisUtterance,
    renderedText: string,
    segment: NarrationSegment,
    nextIndex: number,
    callbacks: Readonly<{
        setSpokenText: (text: string) => void;
        setTurn: (next: (value: number) => number) => void;
        onBusyChange: (busy: boolean) => void;
        setStatus: (status: string) => void;
        setError: (error: string) => void;
        onError: () => void;
    }>
): void {
    const { current, processed } = session;
    const { setSpokenText, setTurn, onBusyChange, setStatus, setError, onError } = callbacks;
    current.current = { utterance: next, segment };
    setSpokenText(renderedText);
    processed.current = nextIndex;
    const fail = (message: string) => {
        if (current.current?.utterance !== next) return;
        current.current = null;
        processed.current = nextIndex - 1;
        onBusyChange(false);
        const explanation = `Narration could not play: ${message}. Disable Narration to continue silently.`;
        setStatus(explanation);
        setError(explanation);
        onError();
    };
    next.onend = () => {
        if (current.current?.utterance === next) {
            current.current = null;
            setSpokenText('');
            setTurn((value) => value + 1);
        }
    };
    next.onerror = (event) => fail(event.error);
    onBusyChange(true);
    setError('');
    setStatus('Reading slide');
    try {
        synth.speak(next);
    } catch {
        fail('browser speech failed');
    }
}
export function SpeechControls({
    settings,
    onSettingsChange,
    segments,
    contextKey,
    settingsTarget,
    playing,
    timeMs,
    speed,
    volume,
    onBusyChange,
    onError,
    resolveText,
}: Readonly<{
    settings: { enabled: boolean; voice: string };
    onSettingsChange?: (settings: { enabled: boolean; voice: string }) => void;
    segments: readonly NarrationSegment[];
    contextKey: string;
    settingsTarget: HTMLElement | null;
    playing: boolean;
    timeMs: number;
    speed: number;
    volume: number;
    onBusyChange: (busy: boolean) => void;
    onError: () => void;
    resolveText?: (segment: NarrationSegment) => string | undefined;
}>) {
    const supported =
        window.speechSynthesis !== undefined &&
        window.SpeechSynthesisUtterance !== undefined;
    const { enabled, voice } = settings;
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [status, setStatus] = useState('Ready');
    const [error, setError] = useState('');
    const [spokenText, setSpokenText] = useState('');
    const [turn, setTurn] = useState(0);
    const current = useRef<Readonly<{ utterance: SpeechSynthesisUtterance; segment: NarrationSegment }> | null>(null);
    const speechPaused = useRef(false);
    const processed = useRef(-1);
    const latestTime = useRef(timeMs);
    useLayoutEffect(() => { latestTime.current = timeMs; }, [timeMs]);
    const signature = JSON.stringify(segments);
    const session = [contextKey, signature, segments, enabled, voice, speed, volume, supported, onBusyChange] as const;
    const [previousSession, setPreviousSession] = useState(session);
    if (session.some((value, index) => !Object.is(value, previousSession[index]))) {
        setPreviousSession(session);
        setSpokenText('');
        setStatus('Ready');
        setError('');
    }
    useEffect(() => {
        if (!supported) return;
        const synth = window.speechSynthesis;
        const update = () => setVoices(synth.getVoices());
        update();
        synth.addEventListener('voiceschanged', update);
        return () => synth.removeEventListener('voiceschanged', update);
    }, [supported]);
    useEffect(() => {
        current.current = null;
        speechPaused.current = false;
        processed.current = narrationStart(segments, latestTime.current) - 1;
        if (supported) window.speechSynthesis.cancel();
        onBusyChange(false);
        return () => {
            current.current = null;
            if (supported) window.speechSynthesis.cancel();
            onBusyChange(false);
        };
    }, [contextKey, signature, segments, enabled, voice, speed, volume, supported, onBusyChange]);
    useEffect(() => {
        if (!supported || !enabled) {
            onBusyChange(false);
            return;
        }
        const synth = window.speechSynthesis;
        // Visibility windows control when narration starts, not when active speech stops.
        const session = { current, speechPaused, processed };
        invalidateChangedNarration(session, synth, resolveText, setSpokenText, onBusyChange);
        if (pauseOrResumeNarration(session, synth, playing, setStatus)) return;
        const { segment, nextIndex } = nextNarrationSegment(segments, processed, timeMs);
        if (!segment || segment.atMs > timeMs) {
            onBusyChange(false);
            setStatus(segment ? 'Waiting for the next text segment' : 'Narration finished');
            return;
        }
        const renderedText = resolveText ? resolveText(segment) : segment.text;
        if (renderedText === undefined) {
            onBusyChange(false);
            setStatus('Waiting for the selected slide text to appear');
            return;
        }
        const next = new SpeechSynthesisUtterance(renderedText);
        next.voice = voices.find((item) => item.voiceURI === voice) ?? null;
        next.volume = Math.min(1, Math.max(0, volume));
        next.rate = Math.min(10, Math.max(0.1, speed));
        beginNarration(session, synth, next, renderedText, segment, nextIndex, {
            setSpokenText, setTurn, onBusyChange, setStatus, setError, onError,
        });
    }, [
        playing,
        timeMs,
        speed,
        volume,
        segments,
        enabled,
        voice,
        voices,
        turn,
        supported,
        onBusyChange,
        onError,
        resolveText,
    ]);
    return (
        <>
            {settingsTarget &&
                createPortal(
                    <fieldset className="narration-settings">
                        <legend>Narration</legend>
                        <label className="editor-checkbox">
                            <input
                                className="form-check-input"
                                aria-label="Narration enabled"
                                type="checkbox"
                                checked={enabled}
                                disabled={!supported || !onSettingsChange}
                                onChange={(event) => {
                                    onSettingsChange?.({ enabled: event.target.checked, voice });
                                }}
                            />
                            <span>Narration enabled</span>
                        </label>
                        <label>
                            Voice{' '}
                            <select
                                className="form-select"
                                aria-label="Narrator voice"
                                value={voice}
                                onChange={(event) => {
                                    onSettingsChange?.({ enabled, voice: event.target.value });
                                }}
                                disabled={!supported || playing || !onSettingsChange}
                            >
                                <option value="">Browser default</option>
                                {voice && !voices.some((item) => item.voiceURI === voice) && (
                                    <option value={voice} disabled>
                                        Saved voice unavailable (using browser default)
                                    </option>
                                )}
                                {voices.map((item) => (
                                    <option key={item.voiceURI} value={item.voiceURI}>
                                        {item.name} ({item.lang})
                                    </option>
                                ))}
                            </select>
                        </label>
                    </fieldset>,
                    settingsTarget
                )}
            {error && (
                <div role="alert" className="alert alert-warning mt-2 mb-0">
                    {error}
                </div>
            )}
            <output hidden data-testid="narration-status">
                {narrationStatus(supported, enabled, status)}
            </output>
            <div hidden aria-label="Current narration">
                {spokenText || 'No narration playing.'}
            </div>
        </>
    );
}
