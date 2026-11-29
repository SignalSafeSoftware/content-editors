import { stripHtmlTags, stripMarkdownLinks } from '@signalsafe/content-editor-react/authoringText';

export interface NarrationSegment {
    id: string;
    atMs: number;
    untilMs?: number;
    text: string;
}

/** Seeking restarts the latest currently visible segment, never a word offset. */
export function narrationStart(segments: readonly NarrationSegment[], timeMs: number): number {
    if (timeMs <= 0) return 0;
    let start = 0;
    segments.forEach((segment, index) => {
        if (segment.atMs <= timeMs && (segment.untilMs === undefined || timeMs < segment.untilMs))
            start = index;
    });
    return start;
}

const ESTIMATED_WORDS_PER_MINUTE = 150;
const MILLISECONDS_PER_MINUTE = 60_000;

/** Speech and the timeline share a playback rate, so compare them at normal speed. */
export function narrationTimingWarnings(
    segments: readonly NarrationSegment[],
    durationMs: number
): string[] {
    const warnings: string[] = [];
    let finishMs = 0;
    for (const segment of segments) {
        // Count visible prose rather than Markdown link destinations or markup.
        const prose = stripHtmlTags(stripMarkdownLinks(segment.text))
            .replace(/[#*_~`>|]/g, ' ');
        const words = prose.match(/\S+/g)?.length ?? 0;
        if (!words) continue;
        const speechMs = (words / ESTIMATED_WORDS_PER_MINUTE) * MILLISECONDS_PER_MINUTE;
        finishMs = Math.max(finishMs, segment.atMs) + speechMs;
        if (segment.untilMs !== undefined && finishMs > segment.untilMs) {
            const visibleSeconds = Math.max(0, segment.untilMs - segment.atMs) / 1000;
            warnings.push(
                `Callout at ${segment.atMs / 1000}s: narration may take about ${Math.ceil(speechMs / 1000)} seconds, but it is visible for ${visibleSeconds} seconds. It may finish around ${Math.ceil(finishMs / 1000)} seconds including earlier narration. Extend its timing or shorten the text.`
            );
        }
    }
    if (finishMs > durationMs) {
        warnings.push(
            `Slide narration may finish around ${Math.ceil(finishMs / 1000)} seconds, beyond the ${durationMs / 1000}-second slide. Extend the slide duration or shorten the text.`
        );
    }
    return warnings;
}
