import type { $ZodIssue } from 'zod/v4/core';

/** Diagnostics retain DOM identity when a different diagnostic is inserted or removed. */
export function validationIssueRows(issues: readonly $ZodIssue[]) {
    const occurrences = new Map<string, number>();
    return issues.map((issue) => {
        const identity = JSON.stringify([issue.path, issue.code, issue.message]);
        const occurrence = occurrences.get(identity) ?? 0;
        occurrences.set(identity, occurrence + 1);
        return { issue, key: `${identity}:${occurrence}` };
    });
}
