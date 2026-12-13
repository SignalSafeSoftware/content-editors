export function NarrationSettings({ enabled, voice, supported, playing, voices, onSettingsChange }: Readonly<{
    enabled: boolean; voice: string; supported: boolean; playing: boolean;
    voices: readonly SpeechSynthesisVoice[];
    onSettingsChange?: (settings: { enabled: boolean; voice: string }) => void;
}>) {
    return (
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
    </fieldset>
    );
}
