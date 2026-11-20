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
            {state.failed
                ? state.failureMessage
                : state.saving
                  ? 'Saving… You can keep editing.'
                  : state.dirty
                    ? 'Unsaved changes'
                    : state.savedAt
                      ? `Saved at ${state.savedAt.toLocaleTimeString()}`
                      : 'No unsaved changes'}
        </div>
    );
}
