import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SpeechControls } from '@signalsafe/lesson-editor-react/SpeechControls';

class Utterance {
    constructor(public text: string) {}
    voice = null;
    volume = 1;
    rate = 1;
    onend: (() => void) | null = null;
    onerror = null;
}

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});

describe('lesson narration timing', () => {
    it('finishes a callout after its hide time and the slide end, and still pauses explicitly', () => {
        const synth = {
            cancel: vi.fn(),
            pause: vi.fn(),
            resume: vi.fn(),
            speak: vi.fn(),
            getVoices: () => [],
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        };
        vi.stubGlobal('speechSynthesis', synth);
        vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
        const onBusyChange = vi.fn();
        const resolveText = vi.fn<() => string | undefined>(() => 'A long callout sentence.');
        const props = {
            settings: { enabled: true, voice: '' },
            segments: [
                { id: 'callout', atMs: 6000, untilMs: 13000, text: 'A long callout sentence.' },
            ],
            contextKey: 'slide-1',
            settingsTarget: null,
            playing: true,
            timeMs: 6000,
            speed: 1,
            volume: 1,
            onBusyChange,
            onError: vi.fn(),
            resolveText,
        };
        const view = render(<SpeechControls {...props} />);
        expect(synth.speak).toHaveBeenCalledTimes(1);
        const utterance = synth.speak.mock.calls[0]?.[0] as Utterance;
        synth.cancel.mockClear();
        onBusyChange.mockClear();
        resolveText.mockReturnValue(undefined);
        view.rerender(<SpeechControls {...props} timeMs={13000} />);
        view.rerender(<SpeechControls {...props} timeMs={16000} />);
        expect(synth.cancel).not.toHaveBeenCalled();
        expect(onBusyChange).not.toHaveBeenCalledWith(false);
        view.rerender(<SpeechControls {...props} timeMs={16000} playing={false} />);
        expect(synth.pause).toHaveBeenCalledOnce();
        view.rerender(<SpeechControls {...props} timeMs={16000} />);
        expect(synth.resume).toHaveBeenCalledOnce();
        act(() => utterance.onend?.());
        expect(onBusyChange).toHaveBeenCalledWith(false);
    });
});

it('follows enabled and voice settings supplied by JSON edits and undo', () => {
    const voices = [
        { name: 'First', voiceURI: 'first', lang: 'en-US', localService: true, default: true },
        { name: 'Second', voiceURI: 'second', lang: 'en-US', localService: true, default: false },
    ];
    const synth = {
        cancel: vi.fn(),
        pause: vi.fn(),
        resume: vi.fn(),
        speak: vi.fn(),
        getVoices: () => voices,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    };
    vi.stubGlobal('speechSynthesis', synth);
    vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
    const target = document.createElement('div');
    document.body.append(target);
    const props = {
        segments: [{ id: 'intro', atMs: 0, text: 'Narration text' }],
        contextKey: 'slide',
        settingsTarget: target,
        playing: false,
        timeMs: 0,
        speed: 1,
        volume: 1,
        onBusyChange: vi.fn(),
        onError: vi.fn(),
        onSettingsChange: vi.fn(),
    };
    const view = render(<SpeechControls {...props} settings={{ enabled: true, voice: 'first' }} />);
    view.rerender(<SpeechControls {...props} settings={{ enabled: false, voice: 'second' }} />);
    expect(screen.getByRole('checkbox', { name: 'Narration enabled' })).not.toBeChecked();
    expect(screen.getByRole('combobox', { name: 'Narrator voice' })).toHaveValue('second');
    expect(synth.speak).not.toHaveBeenCalled();
    view.rerender(
        <SpeechControls {...props} playing settings={{ enabled: true, voice: 'second' }} />
    );
    expect(screen.getByRole('checkbox', { name: 'Narration enabled' })).toBeChecked();
    expect(synth.speak).toHaveBeenCalledWith(
        expect.objectContaining({ voice: voices[1], text: 'Narration text' })
    );
    view.unmount();
    target.remove();
});
