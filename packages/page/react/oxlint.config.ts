import { editorConfig } from '../../../scripts/editor-lint.mjs';

const config = editorConfig(
    ['dist/**', 'showcase/dist/**', 'assets/public/jsoneditor/**', 'node_modules/**', 'coverage/**', 'test-results/**', 'playwright-report/**', 'src/contracts/**'],
    ['scripts/**/*.mjs', 'tests/**/*.mjs', 'showcase/*.mjs', '*.mjs'],
);

export default config;
