import { EditorViewportSelect, EDITOR_VIEWPORT_PRESETS } from '@signalsafe/content-editor-react/EditorViewportSelect';
/** Explicit widths exercise the same container breakpoints as learner playback. */
export type LessonViewport = 'full' | 'desktop' | 'tablet' | 'mobile' | `${number}`;
export const LESSON_VIEWPORTS: readonly Readonly<{id: LessonViewport; label: string; width: number | undefined}>[] = [
    { id: 'full', label: 'Available', width: undefined },
    ...EDITOR_VIEWPORT_PRESETS.map<{id: LessonViewport; label: string; width: number}>(({width, label}) => ({ id: width === 375 ? 'mobile' : width === 768 ? 'tablet' : width === 992 ? 'desktop' : `${width}` as const, label, width })),
];
export function viewportWidth(id: LessonViewport): number | undefined {
    const width = LESSON_VIEWPORTS.find(item => item.id === id)?.width ?? Number(id);
    return Number.isInteger(width) && width >= 240 && width <= 7680 ? width : undefined;
}
export function viewportId(width: number | null): LessonViewport {
    if (width === null) return 'full';
    return LESSON_VIEWPORTS.find(item => item.width === width)?.id ?? `${width}`;
}
export function ViewportSelect({ label, value, onChange }: Readonly<{
    label: string;
    value: LessonViewport;
    onChange: (value: LessonViewport) => void;
}>) {
    const width = viewportWidth(value);
    const options = LESSON_VIEWPORTS.some(item => item.id === value) ? LESSON_VIEWPORTS : [...LESSON_VIEWPORTS, { id: value, label: `Custom (${width}px)`, width }];
    return <EditorViewportSelect label={label} value={value} options={options} onChange={onChange} />;
}
