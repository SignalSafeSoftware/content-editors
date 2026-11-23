import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { LessonDraftStatus, type LessonDraftState } from './LessonDraftStatus';
import { leaveLesson } from './lessonDeparture';
import { LessonDocumentEditor } from './LessonDocumentEditor';
import type { LessonImageLibrary } from './ImageAssetPicker';
import type { LessonSimulatorLibrary } from './LessonSimulatorLibrary';

type EditorHistory = Readonly<{
    label?: string;
    canUndo: boolean;
    canRedo: boolean;
    undo: () => void;
    redo: () => void;
}>;

function draftSaveLabel(saving: boolean, failed: boolean): string {
    if (saving) return 'Saving…';
    if (failed) return 'Retry save';
    return 'Save draft';
}
/** One authoring surface; hosts own commands, draft persistence and metadata policies. */
export function LessonEditor({
    title,
    text,
    onChange,
    history,
    properties,
    workflow,
    draftState,
    disabled = false,
    imageAssets,
    simulatorLibrary,
}: Readonly<{
    title: string;
    text: string;
    onChange: (text: string, label?: string) => void;
    history: EditorHistory;
    properties: ReactNode;
    workflow: Readonly<{
        saveDraft: () => void;
        cancel: () => void;
    }>;
    draftState: LessonDraftState;
    disabled?: boolean;
    imageAssets?: LessonImageLibrary;
    simulatorLibrary?: LessonSimulatorLibrary;
}>) {
    const [controlsTarget, setControlsTarget] = useState<HTMLSpanElement | null>(null);
    function shortcut(event: KeyboardEvent<HTMLDivElement>) {
        if (disabled || !(event.ctrlKey || event.metaKey) || event.altKey) return;
        const key = event.key.toLowerCase();
        if (key !== 'z' && key !== 'y') return;
        event.preventDefault();
        event.stopPropagation();
        if (key === 'y' || event.shiftKey) history.redo();
        else history.undo();
    }
    return (
        <div className="lesson-editor" onKeyDownCapture={shortcut}>
            <div
                role="toolbar"
                aria-label="Lesson actions"
                className="lesson-authoring-toolbar d-flex flex-wrap align-items-center gap-2 mb-3"
            >
                <strong className="lesson-authoring-title me-auto text-break">
                    {title || 'Untitled lesson'}
                </strong>
                <div
                    className="lesson-authoring-actions d-flex flex-wrap justify-content-end align-items-center gap-2 ms-auto"
                    style={{ maxWidth: '100%' }}
                >
                    <span
                        ref={setControlsTarget}
                        className="d-flex flex-wrap align-items-center gap-2"
                    />
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={disabled || !history.canUndo}
                        onClick={history.undo}
                        title="Undo (Ctrl/⌘ Z)"
                    >
                        Undo
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={disabled || !history.canRedo}
                        onClick={history.redo}
                        title="Redo (Ctrl/⌘ Shift Z)"
                    >
                        Redo
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary btn-sm"
                        disabled={disabled || draftState.saving || draftState.failed}
                    >
                        Review
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={disabled || draftState.saving}
                        onClick={workflow.saveDraft}
                    >
                        {draftSaveLabel(draftState.saving, draftState.failed)}
                    </button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm"
                        disabled={disabled}
                        onClick={() =>
                            leaveLesson(
                                draftState.dirty || draftState.saving || draftState.failed,
                                workflow.cancel
                            )
                        }
                    >
                        Cancel
                    </button>
                </div>
            </div>
            <LessonDraftStatus state={draftState} />
            {history.label?.endsWith('deleted') && (
                <output  className="alert alert-info py-2 d-block">
                    {history.label}.{' '}
                    <button
                        type="button"
                        className="btn btn-link btn-sm"
                        disabled={disabled}
                        onClick={history.undo}
                    >
                        Undo deletion
                    </button>
                </output>
            )}
            <LessonDocumentEditor
                text={text}
                onChange={onChange}
                controlsTarget={controlsTarget}
                properties={properties}
                disabled={disabled}
                imageAssets={imageAssets}
                simulatorLibrary={simulatorLibrary}
            />
        </div>
    );
}
