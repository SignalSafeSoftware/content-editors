import { EditorViewportSelect, EDITOR_VIEWPORT_PRESETS } from '@signalsafe/content-editor-react/EditorViewportSelect';
/** Explicit widths exercise the same container breakpoints as learner playback. */
export type SlideViewport = 'full' | 'desktop' | 'tablet' | 'mobile' | `${number}`;
export const SLIDE_VIEWPORTS: readonly Readonly<{id: SlideViewport; label: string; width: number | undefined}>[] = [
    { id: 'full', label: 'Available', width: undefined },
    ...EDITOR_VIEWPORT_PRESETS.map<{id: SlideViewport; label: string; width: number}>(({width, label}) => ({ id: width === 375 ? 'mobile' : width === 768 ? 'tablet' : width === 992 ? 'desktop' : `${width}` as const, label, width })),
];
export function viewportWidth(id: SlideViewport): number | undefined {
    const width = SLIDE_VIEWPORTS.find(item => item.id === id)?.width ?? Number(id);
    return Number.isInteger(width) && width >= 240 && width <= 7680 ? width : undefined;
}
export function viewportId(width: number | null): SlideViewport {
    if (width === null) return 'full';
    return SLIDE_VIEWPORTS.find(item => item.width === width)?.id ?? `${width}`;
}
export function ViewportSelect({ label, value, onChange }: Readonly<{
    label: string;
    value: SlideViewport;
    onChange: (value: SlideViewport) => void;
}>) {
    const width = viewportWidth(value);
    const options = SLIDE_VIEWPORTS.some(item => item.id === value) ? SLIDE_VIEWPORTS : [...SLIDE_VIEWPORTS, { id: value, label: `Custom (${width}px)`, width }];
    return <EditorViewportSelect label={label} value={value} options={options} onChange={onChange} />;
}
