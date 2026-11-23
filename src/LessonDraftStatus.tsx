export type LessonDraftState = Readonly<{
    failed: boolean;
    failureMessage: string;
    saving: boolean;
    dirty: boolean;
    savedAt: Date | null;
}>;

export function LessonDraftStatus({ state }: Readonly<{ state: LessonDraftState }>) {
    return (
        <div role={state.failed ? 'alert' : 'status'} className="small mb-3">
            {draftStatusMessage(state)}
        </div>
    );
}

function draftStatusMessage(state: LessonDraftState): string {
    if (state.failed) return state.failureMessage;
    if (state.saving) return 'Saving… You can keep editing.';
    if (state.dirty) return 'Unsaved changes';
    if (state.savedAt) return `Saved at ${state.savedAt.toLocaleTimeString()}`;
    return 'No unsaved changes';
}
