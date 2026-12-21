import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: '.',
    testMatch: '**/*.spec.ts',
    forbidOnly: Boolean(process.env.CI),
    workers: 1,
    retries: 0,
    timeout: 30000,
    use: { browserName: 'chromium', baseURL: 'http://127.0.0.1:4190', trace: 'retain-on-failure' },
    webServer: {
        command: 'node --run showcase:preview',
        url: 'http://127.0.0.1:4190',
        reuseExistingServer: !process.env.CI,
    },
});
