/** Explicit widths exercise the same container breakpoints as learner playback. */
export const LESSON_VIEWPORTS = [
    { id: 'full', label: 'Available width', width: undefined },
    { id: 'desktop', label: 'Desktop (1024px)', width: 1024 },
    { id: 'tablet', label: 'Tablet (768px)', width: 768 },
    { id: 'mobile', label: 'Phone (375px)', width: 375 },
] as const;
export type LessonViewport = (typeof LESSON_VIEWPORTS)[number]['id'];
export function viewportWidth(id: LessonViewport): number | undefined {
    return LESSON_VIEWPORTS.find((item) => item.id === id)?.width;
}
export function ViewportSelect({
    label,
    value,
    onChange,
}: Readonly<{
    label: string;
    value: LessonViewport;
    onChange: (value: LessonViewport) => void;
}>) {
    return (
        <label className="lesson-viewport-select small d-flex flex-wrap align-items-center gap-2">
            {label}
            <select
                className="form-select form-select-sm w-auto"
                value={value}
                onChange={(event) => {
                    const choice = LESSON_VIEWPORTS.find((item) => item.id === event.target.value);
                    if (choice) onChange(choice.id);
                }}
            >
                {LESSON_VIEWPORTS.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
