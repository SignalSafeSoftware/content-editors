import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SpeechControls } from '@signalsafe/slide-editor-react/SpeechControls';

class Utterance {
    constructor(public text: string) {}
    voice: SpeechSynthesisVoice | null = null;
    volume = 1;
    rate = 1;
    onend: (() => void) | null = null;
    onerror: ((event: { error: string }) => void) | null = null;
}
const voice: SpeechSynthesisVoice = {
    name: 'Narrator',
    voiceURI: 'available',
    lang: 'en-US',
    default: true,
    localService: true,
};
function browserSpeech() {
    const synth = {
        cancel: vi.fn(),
        pause: vi.fn(),
        resume: vi.fn(),
        speak: vi.fn<(utterance: Utterance) => void>(),
        getVoices: vi.fn(() => [voice]),
        addEventListener: vi.fn<(name: string, callback: () => void) => void>(),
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
        segments: [{ id: 'one', atMs: 0, text: 'Original text' }],
        contextKey: 'one',
        settingsTarget: null,
        playing: false,
        timeMs: 0,
        speed: 1,
        volume: 1,
        onBusyChange: vi.fn(),
        onError: vi.fn(),
    };
}
function spoken(synth: ReturnType<typeof browserSpeech>, index = 0): Utterance {
    const value = synth.speak.mock.calls[index]?.[0];
    if (!value) throw new Error('No utterance was started');
    return value;
}
afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});

it('pauses once, resumes the active utterance and ignores stale browser completion/failure callbacks', () => {
    const synth = browserSpeech(),
        initial = props();
    let text: string | undefined = 'Original text';
    const resolveText = () => text;
    const view = render(<SpeechControls {...initial} resolveText={resolveText} />);
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} playing />);
    const original = spoken(synth);
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} playing timeMs={1} />);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} timeMs={2} />);
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} timeMs={3} />);
    expect(synth.pause).toHaveBeenCalledOnce();
    expect(screen.getByTestId('narration-status')).toHaveTextContent('Narration paused');
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} playing timeMs={4} />);
    expect(synth.resume).toHaveBeenCalledOnce();
    text = undefined;
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} playing timeMs={5} />);
    expect(synth.speak).toHaveBeenCalledTimes(1);
    text = 'Revised text';
    view.rerender(<SpeechControls {...initial} resolveText={resolveText} playing timeMs={6} />);
    expect(spoken(synth, 1).text).toBe('Revised text');
    act(() => {
        original.onend?.();
        original.onerror?.({ error: 'stale' });
    });
    expect(initial.onError).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Current narration')).toHaveTextContent('Revised text');
    const replacement = spoken(synth, 1);
    act(() => replacement.onend?.());
    expect(screen.getByTestId('narration-status')).toHaveTextContent('Narration finished');
    act(() => {
        replacement.onend?.();
        replacement.onerror?.({ error: 'already complete' });
    });
    expect(initial.onError).not.toHaveBeenCalled();
});

it('skips expired unstarted text, waits for future windows and waits for unavailable rendered text', () => {
    const synth = browserSpeech(),
        initial = props();
    const segments = [
        { id: 'expired', atMs: 0, untilMs: 10, text: 'Expired' },
        { id: 'future', atMs: 20, untilMs: 100, text: 'Upcoming' },
    ];
    let text: string | undefined = undefined;
    const resolveText = () => text;
    const view = render(
        <SpeechControls {...initial} segments={segments} resolveText={resolveText} />,
    );
    view.rerender(
        <SpeechControls
            {...initial}
            segments={segments}
            resolveText={resolveText}
            playing
            timeMs={10}
        />,
    );
    expect(screen.getByTestId('narration-status')).toHaveTextContent(
        'Waiting for the next text segment',
    );
    view.rerender(
        <SpeechControls
            {...initial}
            segments={segments}
            resolveText={resolveText}
            playing
            timeMs={20}
        />,
    );
    expect(screen.getByTestId('narration-status')).toHaveTextContent(
        'Waiting for the selected slide text to appear',
    );
    text = '';
    view.rerender(
        <SpeechControls
            {...initial}
            segments={segments}
            resolveText={resolveText}
            playing
            timeMs={21}
        />,
    );
    expect(spoken(synth).text).toBe('');
    expect(synth.speak).toHaveBeenCalledOnce();
});

it('refreshes browser voices and forwards enabled/voice controls without mutating settings', () => {
    const synth = browserSpeech(),
        initial = props();
    const target = document.createElement('div');
    document.body.append(target);
    const view = render(<SpeechControls {...initial} settingsTarget={target} />);
    fireEvent.click(screen.getByLabelText('Narration enabled'));
    expect(initial.onSettingsChange).toHaveBeenLastCalledWith({
        enabled: false,
        voice: 'available',
    });
    fireEvent.change(screen.getByLabelText('Narrator voice'), { target: { value: '' } });
    expect(initial.onSettingsChange).toHaveBeenLastCalledWith({ enabled: true, voice: '' });
    const second = { ...voice, voiceURI: 'second', name: 'Second narrator' };
    synth.getVoices.mockReturnValue([voice, second]);
    const refresh = synth.addEventListener.mock.calls[0]?.[1];
    if (!refresh) throw new Error('Missing voice listener');
    act(refresh);
    expect(screen.getByRole('option', { name: 'Second narrator (en-US)' })).toBeInTheDocument();
    view.rerender(
        <SpeechControls
            {...initial}
            settings={{ enabled: false, voice: 'available' }}
            settingsTarget={target}
        />,
    );
    expect(screen.getByTestId('narration-status')).toHaveTextContent('Narration off');
    view.unmount();
    expect(synth.removeEventListener).toHaveBeenCalledWith('voiceschanged', refresh);
    target.remove();
});

it.each(['speech', 'constructor'] as const)(
    'runs silently when the browser lacks %s support',
    (missing) => {
        const synth = browserSpeech(),
            initial = props();
        vi.stubGlobal(
            missing === 'speech' ? 'speechSynthesis' : 'SpeechSynthesisUtterance',
            undefined,
        );
        render(<SpeechControls {...initial} playing />);
        expect(screen.getByTestId('narration-status')).toHaveTextContent(
            'Text-to-speech unavailable',
        );
        expect(synth.speak).not.toHaveBeenCalled();
        expect(initial.onBusyChange).toHaveBeenLastCalledWith(false);
    },
);
