import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import babelParser from "@babel/eslint-parser";
import { defineConfig } from "eslint/config";
import oxlint from "./.oxlintrc.json" with { type: "json" };
import rules from "../../../eslint.rules.json" with { type: "json" };

const configuration = defineConfig(
    {
        ignores: oxlint.ignorePatterns,
    },
    {
        files: ["scripts/**/*.mjs", "showcase/tooling/**/*.mjs", "tests/**/*.mjs", "*.mjs"],
        rules: { "no-undef": "error", "no-global-assign": "error" },
        languageOptions: { globals: globals.node },
    },
    {
        files: ["**/*.{ts,tsx}"],
        plugins: { "react-hooks": reactHooks },
        languageOptions: {
            globals: globals.browser,
            parser: babelParser,
            parserOptions: {
                requireConfigFile: false,
                babelOptions: {
                    configFile: false,
                    babelrc: false,
                    parserOpts: { plugins: ["typescript", "jsx"] },
                },
            },
        },
        rules,
    },
);

export default configuration;
