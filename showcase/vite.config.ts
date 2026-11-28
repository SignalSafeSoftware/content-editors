import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
export default defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)), base: './', plugins: [react()],
    resolve: { dedupe: ['react', 'react-dom'], alias: [{ find: '@signalsafe/lesson-editor-react/styles.css', replacement: fileURLToPath(new URL('../src/lesson-slides.css', import.meta.url)) }, { find: /^@signalsafe\/lesson-editor-react\/(.*)$/, replacement: fileURLToPath(new URL('../src/$1', import.meta.url)) }] },
    build: { outDir: 'dist', emptyOutDir: true },
});
