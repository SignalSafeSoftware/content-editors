import { useState } from 'react';
import type {
    PuckSlideContentInput,
    SlideTimelineEvent,
} from './contracts/types.gen';
import { blockText } from '@signalsafe/content-editor-react/authoringActions';
import { cursorEnd } from './timelineCursor';

const STEP_SECONDS = 0.1;
function timePosition(fraction: number): string {
    return `${fraction * 100}%`;
}
function eventLabel(event: SlideTimelineEvent, index: number): string {
    const action =
        event.command === 'navigate'
            ? `${event.destination.app} · ${event.destination.screen}`
            : event.command;
    return `Event ${index + 1} · ${action} · ${event.atMs / 1000}s`;
}
type PositionedEvent = { event: SlideTimelineEvent; index: number };
type EventGroup = [PositionedEvent, ...PositionedEvent[]];

function updateCalloutData(
    data: PuckSlideContentInput,
    selected: Extract<PuckSlideContentInput['content'][number], { type: 'Callout' }>,
    field: 'showAfterSeconds' | 'hideAfterSeconds',
    value: number,
    duration: number
): PuckSlideContentInput {
    const start = selected.props.showAfterSeconds;
    const end = selected.props.hideAfterSeconds;
    const next = field === 'showAfterSeconds'
        ? Math.max(0, Math.min(value, end - STEP_SECONDS, duration - STEP_SECONDS))
        : Math.max(Math.max(0, Math.min(duration, start)) + STEP_SECONDS, Math.min(duration, value));
    return {
        ...data,
        content: data.content.map((block) => block === selected
            ? { ...selected, props: { ...selected.props, [field]: Math.round(next * 10) / 10 } }
            : block),
    };
}
/** One ruler projects callout fields, exact navigation and cursor segments onto the slide clock. */
export function CalloutTimeline({
    data,
    timeMs,
    onSeek,
    durationMs,
    onChange,
    onSelect,
    events = [],
    selectedEventId,
    onSelectEvent,
}: Readonly<{
    data: PuckSlideContentInput;
    timeMs: number;
    onSeek: (timeMs: number) => void;
    durationMs: number;
    onChange: (data: PuckSlideContentInput) => void;
    onSelect: (id: string) => void;
    events?: readonly SlideTimelineEvent[];
    selectedEventId?: string;
    onSelectEvent?: (id: string) => void;
}>) {
    const callouts = data.content.filter((block) => block.type === 'Callout');
    const [selectedId, setSelectedId] = useState('');
    const selected = callouts.find((block) => block.props.id === selectedId) ?? callouts[0];
    if (!selected && !events.length) return null;
    const eventGroups = new Map<number, EventGroup>();
    events.forEach((event, index) => {
        const group = eventGroups.get(event.atMs);
        if (group) group.push({ event, index });
        else eventGroups.set(event.atMs, [{ event, index }]);
    });
    const duration = durationMs / 1000;
    const start = selected?.props.showAfterSeconds ?? 0;
    const end = selected?.props.hideAfterSeconds ?? duration;
    const name = `Callout ${selected ? callouts.indexOf(selected) + 1 : 0}`;
    const bound = (value: number) => Math.max(0, Math.min(duration, value));
    const fraction = (value: number) => Math.max(0, Math.min(1, value / durationMs));
    return (
        <section className="lesson-callout-timeline mb-2" aria-label="Callout timeline">
            {callouts.length > 1 && (
                <select
                    className="form-select form-select-sm mb-2"
                    aria-label="Callout timing selection"
                    value={selected?.props.id}
                    onChange={(event) => {
                        setSelectedId(event.target.value);
                        onSelect(event.target.value);
                    }}
                >
                    {callouts.map((block, index) => (
                        <option key={block.props.id} value={block.props.id}>
                            Callout {index + 1}: {blockText(block.props.text) || 'Untitled'}
                        </option>
                    ))}
                </select>
            )}
            <div className="lesson-timeline-active">
                <div className="d-flex justify-content-end">
                    <output className="text-nowrap small">
                        {start}–{end}s
                    </output>
                </div>
                <div
                    className="lesson-time-track mt-3"
                    onPointerDown={(event) => {
                        if (
                            event.target instanceof Element &&
                            event.target.closest('input, button, select')
                        )
                            return;
                        const bounds = event.currentTarget.getBoundingClientRect();
                        const origin = bounds.left + event.currentTarget.clientLeft;
                        const travel = event.currentTarget.clientWidth;
                        if (travel > 0)
                            onSeek(
                                Math.round(
                                    Math.max(0, Math.min(1, (event.clientX - origin) / travel)) *
                                        durationMs
                                )
                            );
                    }}
                >
                    <input
                        type="range"
                        min={0}
                        max={durationMs}
                        step={100}
                        value={timeMs}
                        aria-label="Slide time"
                        aria-valuetext={`${(timeMs / 1000).toFixed(1)} seconds`}
                        className="lesson-time-range lesson-time-playhead"
                        onChange={(event) => onSeek(Number(event.target.value))}
                    />
                    <div
                        className="lesson-time-cursor"
                        aria-hidden="true"
                        style={{ left: timePosition(fraction(timeMs)) }}
                    />
                    {selected && (
                        <>
                            <div
                                className="lesson-time-window"
                                style={{
                                    left: timePosition(bound(start) / duration),
                                    right: timePosition(
                                        1 - Math.max(bound(start), bound(end)) / duration
                                    ),
                                }}
                            />
                            <input
                                type="range"
                                min={0}
                                max={duration}
                                step={STEP_SECONDS}
                                value={bound(start)}
                                className="lesson-time-range lesson-time-start"
                                aria-label={`${name} show time`}
                                aria-valuetext={`${start} seconds`}
                                onChange={(event) =>
                                    onChange(updateCalloutData(data, selected, 'showAfterSeconds', Number(event.target.value), duration))
                                }
                            />
                            <input
                                type="range"
                                min={0}
                                max={duration}
                                step={STEP_SECONDS}
                                value={bound(end)}
                                className="lesson-time-range lesson-time-end"
                                aria-label={`${name} hide time`}
                                aria-valuetext={`${end} seconds`}
                                onChange={(event) =>
                                    onChange(updateCalloutData(data, selected, 'hideAfterSeconds', Number(event.target.value), duration))
                                }
                            />
                        </>
                    )}
                    {events.map(
                        (event) =>
                            event.command === 'cursor' && (
                                <span
                                    key={event.id}
                                    className="lesson-timeline-motion"
                                    aria-hidden="true"
                                    style={{
                                        left: timePosition(fraction(event.atMs)),
                                        width: timePosition(
                                            fraction(cursorEnd(event)) - fraction(event.atMs)
                                        ),
                                        background: event.color,
                                    }}
                                />
                            )
                    )}
                    {Array.from(eventGroups, ([atMs, group]) => {
                        const first = group[0];
                        if (group.length === 1)
                            return (
                                <button
                                    key={atMs}
                                    type="button"
                                    className="lesson-timeline-event"
                                    style={{
                                        left: timePosition(fraction(atMs)),
                                        ...(first.event.command === 'cursor'
                                            ? { background: first.event.color }
                                            : {}),
                                    }}
                                    title={eventLabel(first.event, first.index)}
                                    aria-label={`Select timeline event ${first.index + 1}`}
                                    aria-pressed={first.event.id === selectedEventId}
                                    onClick={() => onSelectEvent?.(first.event.id)}
                                />
                            );
                        const selectedEvent = group.find(
                            ({ event }) => event.id === selectedEventId
                        );
                        return (
                            <select
                                key={atMs}
                                className="form-select form-select-sm lesson-timeline-event-group"
                                style={{ left: timePosition(fraction(atMs)) }}
                                aria-label={`Timeline events at ${atMs / 1000} seconds`}
                                title={
                                    selectedEvent
                                        ? eventLabel(selectedEvent.event, selectedEvent.index)
                                        : `${group.length} events at ${atMs / 1000}s`
                                }
                                data-selected={selectedEvent ? true : undefined}
                                value={selectedEvent?.event.id ?? ''}
                                onChange={(change) => {
                                    const selection = group.find(
                                        ({ event }) => event.id === change.target.value
                                    );
                                    if (selection) onSelectEvent?.(selection.event.id);
                                }}
                            >
                                <option value="" disabled>
                                    {group.length} events
                                </option>
                                {group.map(({ event, index }) => (
                                    <option key={event.id} value={event.id}>
                                        {eventLabel(event, index)}
                                    </option>
                                ))}
                            </select>
                        );
                    })}
                </div>
                {selected && (start >= end || end > duration) && (
                    <small className="text-warning-emphasis">
                        Timing extends outside this slide or needs correction in the inspector.
                    </small>
                )}
            </div>
        </section>
    );
}
