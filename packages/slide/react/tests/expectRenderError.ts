import { expect, vi } from 'vitest';
import { version } from 'react';

/** Assert only the deliberately exercised React boundary diagnostic. */
export function expectRenderError(action: () => void, message: string, component: string) {
    const reported = vi.spyOn(console, 'error').mockImplementation(() => {});
    const expectedFailure = (event: ErrorEvent) => {
        expect(event.error).toBeInstanceOf(Error);
        expect(event.error.message).toBe(message);
        event.preventDefault();
    };
    window.addEventListener('error', expectedFailure);
    try {
        expect(action).toThrow(message);
        if (version.startsWith('19.')) expect(reported).not.toHaveBeenCalled();
        else expect(reported).toHaveBeenCalled();
        for (const [diagnostic] of reported.mock.calls) {
            if (diagnostic instanceof Error) expect(diagnostic.message).toBe(message);
            else expect(diagnostic).toEqual(expect.stringContaining(`The above error occurred in the <${component}> component:`));
        }
    } finally {
        window.removeEventListener('error', expectedFailure);
        reported.mockRestore();
    }
}
