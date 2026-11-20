import { leaveLesson } from './lessonDeparture';
import type { FormEvent } from 'react';

export function LessonReviewActions({
    busy,
    attempted,
    blocked = false,
    unsaved = false,
    publish,
    edit,
    cancel,
}: Readonly<{
    busy: boolean;
    attempted: boolean;
    blocked?: boolean;
    unsaved?: boolean;
    publish: (event: FormEvent<HTMLFormElement>) => void;
    edit: () => void;
    cancel: () => void;
}>) {
    return (
        <div className="mt-3">
            <form aria-label="Confirm lesson publication" onSubmit={publish}>
                <fieldset disabled={busy || blocked}>
                    <legend className="text-break">Publish this exact lesson?</legend>
                    <button className="btn btn-primary" type="submit">
                        {busy
                            ? 'Publishing…'
                            : attempted
                              ? 'Retry same publication'
                              : 'Publish lesson'}
                    </button>
                </fieldset>
            </form>
            <button
                type="button"
                className="btn btn-outline-secondary mt-2"
                disabled={busy || attempted}
                onClick={edit}
            >
                Edit lesson draft
            </button>
            <button
                type="button"
                className="btn btn-outline-secondary mt-2 ms-2"
                disabled={busy}
                onClick={() => leaveLesson(unsaved, cancel)}
            >
                Cancel
            </button>
        </div>
    );
}
