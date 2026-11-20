import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SpeechControls } from '@signalsafe/lesson-editor-react/SpeechControls';

class Utterance {
    constructor(public text: string) {}
    voice: SpeechSynthesisVoice | null = null;
    volume = 1;
    rate = 1;
    onend: (() => void) | null = null;
    onerror: ((event: { error: string }) => void) | null = null;
}
const voice = {
    name: 'Available voice',
    voiceURI: 'available',
    lang: 'en-US',
    default: true,
    localService: true,
};
function speech() {
    const synth = {
        cancel: vi.fn(),
        pause: vi.fn(),
        resume: vi.fn(),
        speak: vi.fn<(utterance: Utterance) => void>(),
        getVoices: () => [voice],
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    };
    vi.stubGlobal('speechSynthesis', synth);
    vi.stubGlobal('SpeechSynthesisUtterance', Utterance);
    return synth;
}
function props() {
    return {
        settings: { enabled: true, voice: 'available' },
        onSettingsChange: vi.fn(),
        segments: [{ id: 'intro', atMs: 0, text: 'Audible field verification' }],
        contextKey: 'slide',
        settingsTarget: null,
        playing: false,
        timeMs: 0,
        speed: 1,
        volume: 1,
        onBusyChange: vi.fn(),
        onError: vi.fn(),
    };
}
afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});

it('explains speech failure visibly, pauses playback and clears the error for a new context', () => {
    const synth = speech();
    const initial = props();
    const view = render(<SpeechControls {...initial} />);
    view.rerender(<SpeechControls {...initial} playing />);
    const utterance = synth.speak.mock.calls[0]?.[0];
    if (!utterance) throw new Error('Missing utterance');
    act(() => utterance.onerror?.({ error: 'voice-unavailable' }));
    expect(screen.getByRole('alert')).toBeVisible();
    expect(screen.getByRole('alert')).toHaveTextContent('voice-unavailable');
    expect(initial.onError).toHaveBeenCalledOnce();
    expect(initial.onBusyChange).toHaveBeenLastCalledWith(false);
    view.rerender(<SpeechControls {...initial} contextKey="new-slide" />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('shows a synchronous browser speech failure instead of silently stopping', () => {
    const synth = speech();
    synth.speak.mockImplementation(() => {
        throw new Error('Speech service unavailable');
    });
    const initial = props();
    const view = render(<SpeechControls {...initial} />);
    view.rerender(<SpeechControls {...initial} playing />);
    expect(screen.getByRole('alert')).toHaveTextContent('browser speech failed');
    expect(initial.onError).toHaveBeenCalledOnce();
});

it('shows a missing saved voice without changing the document and uses the browser default', () => {
    const synth = speech();
    const initial = props();
    const target = document.createElement('div');
    document.body.append(target);
    const settings = { enabled: true, voice: 'other-computer-voice' };
    const view = render(
        <SpeechControls {...initial} settings={settings} settingsTarget={target} />
    );
    expect(screen.getByRole('combobox', { name: 'Narrator voice' })).toHaveValue(settings.voice);
    expect(screen.getByRole('option', { name: /unavailable.*browser default/i })).toBeDisabled();
    view.rerender(
        <SpeechControls {...initial} settings={settings} settingsTarget={target} playing />
    );
    expect(synth.speak).toHaveBeenCalledWith(expect.objectContaining({ voice: null }));
    expect(initial.onSettingsChange).not.toHaveBeenCalled();
    view.unmount();
    target.remove();
});

it.each([
    { volume: 0, speed: 0.5 },
    { volume: 0.35, speed: 1.25 },
    { volume: 1, speed: 2 },
])(
    'sends selected voice, volume $volume and speed $speed to browser speech',
    ({ volume, speed }) => {
        const synth = speech();
        const initial = { ...props(), volume, speed };
        const view = render(<SpeechControls {...initial} />);
        view.rerender(<SpeechControls {...initial} playing />);
        expect(synth.speak).toHaveBeenCalledWith(
            expect.objectContaining({ voice, volume, rate: speed })
        );
    }
);
