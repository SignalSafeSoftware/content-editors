import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SlidePlaybackControls } from '../src/SlidePlaybackControls';
afterEach(cleanup);
it('forwards playback timing/speed, restart and volume controls while preserving the last audible volume', () => {
    const playback = {
        playing: false,
        timeMs: 1200,
        speed: 1,
        revision: 0,
        play: vi.fn(),
        pause: vi.fn(),
        seek: vi.fn(),
        setSpeed: vi.fn(),
    };
    const volume = vi.fn();
    const view = render(
        <SlidePlaybackControls
            playback={playback}
            durationMs={5000}
            volume={0.35}
            onVolume={volume}
        />,
    );
    fireEvent.change(screen.getByLabelText('Slide time'), { target: { value: '2400' } });
    expect(playback.seek).toHaveBeenLastCalledWith(2400);
    fireEvent.click(screen.getByRole('button', { name: 'Restart' }));
    expect(playback.seek).toHaveBeenLastCalledWith(0);
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(playback.play).toHaveBeenCalledOnce();
    fireEvent.change(screen.getByLabelText('Playback speed'), { target: { value: '1.5' } });
    expect(playback.setSpeed).toHaveBeenCalledWith(1.5);
    fireEvent.change(screen.getByLabelText('Narration volume'), { target: { value: '0.7' } });
    expect(volume).toHaveBeenLastCalledWith(0.7);
    fireEvent.click(screen.getByRole('button', { name: 'Mute narration' }));
    expect(volume).toHaveBeenLastCalledWith(0);
    view.rerender(
        <SlidePlaybackControls
            playback={{ ...playback, playing: true }}
            durationMs={5000}
            volume={0}
            onVolume={volume}
            timeline={<p>Custom timeline</p>}
        />,
    );
    expect(screen.queryByLabelText('Slide time')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(playback.pause).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('button', { name: 'Unmute narration' }));
    expect(volume).toHaveBeenLastCalledWith(0.35);
    view.rerender(
        <SlidePlaybackControls
            playback={playback}
            durationMs={5000}
            volume={1}
            onVolume={volume}
            playDisabled
        />,
    );
    expect(screen.getByRole('button', { name: 'Play' })).toBeDisabled();
});
