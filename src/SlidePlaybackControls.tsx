import { useEffect, useRef, type ReactNode } from 'react';
import { Button, Form } from 'react-bootstrap';
import type { usePlayback } from './usePlayback';

export function SlidePlaybackControls({
    playback,
    timeline,
    durationMs,
    volume,
    onVolume,
    playDisabled = false,
}: Readonly<{
    playback: ReturnType<typeof usePlayback>;
    timeline?: ReactNode;
    durationMs: number;
    volume: number;
    onVolume: (volume: number) => void;
    playDisabled?: boolean;
}>) {
    const previousVolume = useRef(volume > 0 ? volume : 1);
    useEffect(() => {
        if (volume > 0) previousVolume.current = volume;
    }, [volume]);
    const muted = volume === 0;
    const soundAction = muted ? 'Unmute narration' : 'Mute narration';
    let volumeIcon = 'up';
    if (muted) volumeIcon = 'mute';
    else if (volume < 0.5) volumeIcon = 'down';
    return (
        <footer className="center-playback-footer">
            {timeline ?? (
                <Form.Range
                    aria-label="Slide time"
                    min={0}
                    max={durationMs}
                    step={100}
                    value={playback.timeMs}
                    onChange={(event) => playback.seek(Number(event.target.value))}
                />
            )}
            <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                <div className="lesson-playback-actions d-flex flex-wrap align-items-center gap-2">
                    <Button
                        type="button"
                        variant="outline-secondary"
                        size="sm"
                        aria-label={playback.playing ? 'Pause' : 'Play'}
                        title={playback.playing ? 'Pause' : 'Play'}
                        disabled={!playback.playing && playDisabled}
                        onClick={playback.playing ? playback.pause : playback.play}
                    >
                        <i
                            aria-hidden="true"
                            className={`bi bi-${playback.playing ? 'pause-fill' : 'play-fill'}`}
                        />
                    </Button>
                    <Button
                        type="button"
                        variant="outline-secondary"
                        size="sm"
                        aria-label="Restart"
                        title="Restart"
                        onClick={() => playback.seek(0)}
                    >
                        <i className="bi bi-arrow-counterclockwise" aria-hidden="true" />
                    </Button>
                    <Button
                        type="button"
                        variant="outline-secondary"
                        size="sm"
                        aria-label={soundAction}
                        title={soundAction}
                        aria-pressed={muted}
                        onClick={() => {
                            if (!muted) previousVolume.current = volume;
                            onVolume(muted ? previousVolume.current : 0);
                        }}
                    >
                        <i
                            className={`bi bi-volume-${volumeIcon}-fill`}
                            aria-hidden="true"
                        />
                    </Button>
                    <Form.Range
                        className="lesson-slide-volume"
                        aria-label="Narration volume"
                        min={0}
                        max={1}
                        step={0.05}
                        value={volume}
                        onChange={(event) => onVolume(Number(event.target.value))}
                    />
                </div>
                <div className="lesson-playback-status ms-auto d-flex flex-wrap align-items-center gap-2">
                    <output className="text-nowrap">
                        {(playback.timeMs / 1000).toFixed(1)}s / {durationMs / 1000}s
                    </output>
                    <Form.Select
                        className="w-auto"
                        size="sm"
                        aria-label="Playback speed"
                        value={playback.speed}
                        onChange={(event) => playback.setSpeed(Number(event.target.value))}
                    >
                        {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                            <option key={speed} value={speed}>
                                {speed}×
                            </option>
                        ))}
                    </Form.Select>
                </div>
            </div>
        </footer>
    );
}
