import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
const configuration = defineConfig({
    root: fileURLToPath(new URL('..', import.meta.url)),
    base: './',
    plugins: [react()],
    resolve: { dedupe: ['react', 'react-dom', 'react-bootstrap'] },
    build: {
        rolldownOptions: {
            output: {
                strictExecutionOrder: true,
                codeSplitting: {
                    includeDependenciesRecursively: false,
                    groups: [
                        { name: 'react', test: /node_modules\/(?:react|react-dom|scheduler)\// },
                        { name: 'vendor', test: /node_modules\//, maxSize: 550_000 },
                    ],
                },
            },
        },
        outDir: 'dist',
        emptyOutDir: true,
    },
});

export default configuration;
