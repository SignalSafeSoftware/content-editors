import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ browserDiagnostics: void }>({
    browserDiagnostics: [async ({ page }, use) => {
        const diagnostics: string[] = [];
        page.on('console', message => {
            if (message.type() === 'warning' || message.type() === 'error') diagnostics.push(message.text());
        });
        page.on('pageerror', error => diagnostics.push(error.stack ?? error.message));
        await use();
        expect(diagnostics, 'Production gallery browser diagnostics').toEqual([]);
    }, { auto: true }],
});
export { expect };
