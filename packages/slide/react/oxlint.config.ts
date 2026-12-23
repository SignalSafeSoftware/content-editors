import { editorConfig } from '../../../scripts/editor-lint.mjs';

const config = editorConfig(
    ['dist/**', 'showcase/dist/**', 'showcase/public/**', 'node_modules/**', 'coverage/**', 'src/contracts/**'],
    ['scripts/**/*.mjs', 'showcase/tooling/**/*.mjs', 'tests/**/*.mjs', '*.mjs'],
);

export default config;
