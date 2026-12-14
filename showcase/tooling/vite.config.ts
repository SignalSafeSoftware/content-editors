import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
const configuration = defineConfig({ root: fileURLToPath(new URL('..', import.meta.url)), base: './', plugins: [react()], resolve: { dedupe: ['react', 'react-dom'] }, build: { outDir: 'dist', emptyOutDir: true } });

export default configuration;
