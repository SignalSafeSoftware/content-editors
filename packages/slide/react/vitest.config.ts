import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
export default defineConfig({
 root: fileURLToPath(new URL('.', import.meta.url)), plugins: [react()],
 resolve: { dedupe: ['react', 'react-dom', 'react-bootstrap'], alias: [{ find: '@signalsafe/slide-editor-react/styles.css', replacement: fileURLToPath(new URL('./src/slide-editor.css', import.meta.url)) }, { find: /^@signalsafe\/slide-editor-react\/(.*)$/, replacement: fileURLToPath(new URL('./src/$1', import.meta.url)) }] },
 ssr: { noExternal: [/^@signalsafe\//] },
 test: { css: { include: [/showcase\/public/] }, server: { deps: { inline: ['@mdxeditor/editor', '@signalsafe/content-editor-react'] } }, environment: 'jsdom', globals: true, setupFiles: ['tests/setup.ts'], include: ['tests/**/*.test.{ts,tsx,mjs}'], coverage: { exclude: ['src/**/*.d.ts'], include: ['src/**/*.{ts,tsx}', 'scripts/**/*.mjs', 'eslint.config.mjs', 'showcase/src/**/*.{ts,tsx}', 'showcase/tooling/*.{ts,mjs}'], reporter: ['text','json','lcov'], thresholds: { perFile: true, statements: 100, branches: 100, functions: 100, lines: 100 } } },
});
