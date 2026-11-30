import { useState } from 'react';
export type TimelineInterval = Readonly<{ id: string; text?: string; startSeconds: number; endSeconds: number }>;
export type TimelineMarker = Readonly<{ id: string; atMs: number; label: string; color?: string; endMs?: number }>;
const STEP_SECONDS = 0.1;
function timePosition(fraction: number): string {
    return `${fraction * 100}%`;
}
type PositionedEvent = { event: TimelineMarker; index: number };
type EventGroup = [PositionedEvent, ...PositionedEvent[]];
/** A shared clock ruler; callers own interval constraints and event semantics. */
export function SlideTimeline({ intervals, events = [], timeMs, onSeek, durationMs, onIntervalChange, onSelect,
    selectedEventId, onSelectEvent, intervalLabel = 'Interval', label = 'Slide timeline' }: Readonly<{
    intervals: readonly TimelineInterval[];
    events?: readonly TimelineMarker[];
    timeMs: number;
    onSeek: (timeMs: number) => void;
    durationMs: number;
    onIntervalChange: (id: string, edge: 'start' | 'end', valueSeconds: number) => void;
    onSelect: (id: string) => void;
    selectedEventId?: string;
    onSelectEvent?: (id: string) => void;
    intervalLabel?: string;
    label?: string;
}>) {
    const [selectedId, setSelectedId] = useState('');
    const selected = intervals.find((item) => item.id === selectedId) ?? intervals[0];
    if (!selected && !events.length) return null;
    const eventGroups = new Map<number, EventGroup>();
    events.forEach((event, index) => {
        const group = eventGroups.get(event.atMs);
        if (group) group.push({ event, index });
        else eventGroups.set(event.atMs, [{ event, index }]);
    });
    const duration = durationMs / 1000;
    const start = selected?.startSeconds ?? 0;
    const end = selected?.endSeconds ?? duration;
    const name = `${intervalLabel} ${selected ? intervals.indexOf(selected) + 1 : 0}`;
    const bound = (value: number) => Math.max(0, Math.min(duration, value));
    const fraction = (value: number) => Math.max(0, Math.min(1, value / durationMs));
    return (
        <section className="lesson-callout-timeline mb-2" aria-label={label}>
            {intervals.length > 1 && (
                <select
                    className="form-select form-select-sm mb-2"
                    aria-label={`${intervalLabel} timing selection`}
                    value={selected?.id}
                    onChange={(event) => {
                        setSelectedId(event.target.value);
                        onSelect(event.target.value);
                    }}
                >
                    {intervals.map((block, index) => (
                        <option key={block.id} value={block.id}>
                            {intervalLabel} {index + 1}: {block.text || 'Untitled'}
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
                                    onIntervalChange(selected.id, 'start', Number(event.target.value))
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
                                    onIntervalChange(selected.id, 'end', Number(event.target.value))
                                }
                            />
                        </>
                    )}
                    {events.map(
                        (event) =>
                            event.endMs !== undefined && (
                                <span
                                    key={event.id}
                                    className="lesson-timeline-motion"
                                    aria-hidden="true"
                                    style={{
                                        left: timePosition(fraction(event.atMs)),
                                        width: timePosition(
                                            fraction(event.endMs) - fraction(event.atMs)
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
                                        ...(first.event.endMs !== undefined
                                            ? { background: first.event.color }
                                            : {}),
                                    }}
                                    title={first.event.label}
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
                                        ? selectedEvent.event.label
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
                                {group.map(({ event }) => (
                                    <option key={event.id} value={event.id}>
                                        {event.label}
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
