import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
    root,
    plugins: [react()],
    resolve: {
        dedupe: ['react', 'react-dom'],
        alias: [
            {
                find: /^@signalsafe\/lesson-editor-react\/(.*)$/,
                replacement: path.join(root, 'src/$1'),
            },
        ],
    },
    ssr: { noExternal: [/^@signalsafe\//] },
    test: {
        environment: 'jsdom',
        coverage: {
            include: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs'],
            reporter: ['text', 'json', 'json-summary', 'lcov'],
            thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 },
        },
        css: { include: [/lesson-slides\.css/] },
        globals: true,
        include: ['tests/**/*.test.{ts,tsx,mjs}'],
        setupFiles: ['tests/setup.ts'],
        server: {
            deps: {
                inline: ['@mdxeditor/editor', '@signalsafe/learning-react', '@signalsafe/content-editor-react'],
            },
        },
    },
});
