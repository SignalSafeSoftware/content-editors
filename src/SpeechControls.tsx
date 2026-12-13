import { createPortal } from 'react-dom';
import { useSpeechNarration, type SpeechNarrationProps } from './narration/useSpeechNarration';
import { NarrationSettings } from './narration/NarrationSettings';

function narrationStatus(supported: boolean, enabled: boolean, status: string): string {
    if (!supported) return 'Text-to-speech unavailable; playback will run silently.';
    if (!enabled) return 'Narration off';
    return status;
}
export function SpeechControls(props: Readonly<SpeechNarrationProps & {
    settingsTarget: HTMLElement | null;
    onSettingsChange?: (settings: { enabled: boolean; voice: string }) => void;
}>) {
    const { settings, onSettingsChange, settingsTarget, playing } = props;
    const { enabled, voice } = settings;
    const { supported, voices, status, error, spokenText } = useSpeechNarration(props);
    return <>
        {settingsTarget && createPortal(<NarrationSettings enabled={enabled} voice={voice} supported={supported} playing={playing} voices={voices} onSettingsChange={onSettingsChange} />, settingsTarget)}
        {error && <div role="alert" className="alert alert-warning mt-2 mb-0">{error}</div>}
        <output hidden data-testid="narration-status">{narrationStatus(supported, enabled, status)}</output>
        <div hidden aria-label="Current narration">{spokenText || 'No narration playing.'}</div>
    </>;
}
