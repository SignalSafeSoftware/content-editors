import type { LessonSlide, LessonSlideDocumentInput } from './contracts/types.gen';
import { orderedSlideBlocks } from '@signalsafe/content-editor-react/layout';
import type { PuckSlideData } from './slideCanvasTypes';
import { stripHtmlTags, stripMarkdownLinks } from '@signalsafe/content-editor-react/authoringText';

export interface NarrationSegment {
    id: string;
    atMs: number;
    untilMs?: number;
    text: string;
}

/** Automatic narration follows the initial visible content, never hidden answers. */
function initiallyNarratedBlocks(puck: PuckSlideData) {
    const ordered = orderedSlideBlocks(puck.content);
    const blocks = new Map(ordered.map((block) => [block.props.id, block]));
    type Block = typeof ordered[number];
    const initiallyVisible = (block: Block): boolean => {
        if (block.props.display === 'none') return false;
        if (block.type === 'DropdownItem') return false;
        if (block.type === 'Reveal' || block.type === 'Modal' || block.type === 'Offcanvas' || block.type === 'Toast')
            return block.props.defaultOpen === true;
        if (block.type === 'Tab' || block.type === 'CarouselItem' || block.type === 'AccordionItem') {
            const parent = block.props.parentId ? blocks.get(block.props.parentId) : undefined;
            if (!parent || !('defaultActiveKey' in parent.props)) return false;
            const defaultActiveKey = parent.props.defaultActiveKey;
            const candidates = ordered.filter((candidate) =>
                candidate.props.parentId === parent.props.id && 'eventKey' in candidate.props &&
                !(candidate.type === 'Tab' && candidate.props.disabled)
            );
            const preferred = candidates.find((candidate) =>
                'eventKey' in candidate.props && candidate.props.eventKey === defaultActiveKey
            );
            const active = preferred ?? (block.type === 'AccordionItem' ? undefined : candidates[0]);
            const activeKey = active && 'eventKey' in active.props ? active.props.eventKey : '';
            return block.props.eventKey === activeKey;
        }
        return true;
    };
    return ordered.filter((block) => {
        let current: Block | undefined = block;
        const visited = new Set<string>();
        while (current) {
            if (visited.has(current.props.id) || !initiallyVisible(current)) return false;
            visited.add(current.props.id);
            current = current.props.parentId ? blocks.get(current.props.parentId) : undefined;
        }
        return true;
    });
}

export function slideNarration(slide: LessonSlide, puck?: PuckSlideData): NarrationSegment[] {
    if (!puck) throw new Error('Missing slide content for narration.');
    const visibleBlocks = initiallyNarratedBlocks(puck);
    const segments: NarrationSegment[] = [
        {
            id: 'intro',
            atMs: 0,
            text: visibleBlocks
                .flatMap<string>((block) => {
                    if (block.type === 'Callout' || block.type === 'Tooltip' || block.type === 'Popover' || !('text' in block.props)) return [];
                    const text = block.props.text ?? '';
                    if (!('format' in block.props) || block.props.format !== 'html') return [text];
                    // Rich text is validated inline HTML; narrate its visible prose and decoded entities.
                    const document = new DOMParser().parseFromString(text, 'text/html');
                    document.querySelectorAll('br').forEach((node) => node.replaceWith(' '));
                    // HTML body nodes have a string textContent; only Document/doctype nodes return null.
                    return [document.body.textContent as string];
                })
                .join('\n\n'),
        },
        ...visibleBlocks.flatMap((block) =>
            block.type === 'Callout'
                ? [
                      {
                          id: block.props.id,
                          atMs: block.props.showAfterSeconds * 1000,
                          untilMs: block.props.hideAfterSeconds * 1000,
                          text: block.props.text,
                      },
                  ]
                : []
        ),
    ];
    return segments
        .filter(
            (segment) =>
                segment.text.trim() &&
                segment.atMs <= slide.durationMs &&
                (segment.untilMs === undefined || segment.untilMs > segment.atMs)
        )
        .sort((a, b) => a.atMs - b.atMs);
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

/** Ordered lesson-wide findings retain their owning slide for navigation and review. */
export function lessonNarrationWarnings(document: LessonSlideDocumentInput) {
    return document.narration.enabled
        ? document.lesson.slides.flatMap((slide, position) =>
              narrationTimingWarnings(
                  slideNarration(slide, document.content[slide.id]),
                  slide.durationMs
              ).map((message) => ({ slideId: slide.id, position, message }))
          )
        : [];
}
