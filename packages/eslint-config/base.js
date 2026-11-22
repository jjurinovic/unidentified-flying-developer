import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
    globalIgnores([
        "**/node_modules/**",
        "**/.next/**",
        "**/.turbo/**",
        "**/dist/**",
        "**/storybook-static/**",
    ]),
    js.configs.recommended,
    tseslint.configs.recommended,
    {
        rules: {
            "arrow-body-style": ["error", "as-needed"],
            "func-style": ["error", "expression"],
            "@typescript-eslint/consistent-type-imports": "error",
            "@typescript-eslint/no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
        },
    },
    prettier,
    {
        rules: {
            curly: ["error", "all"],
            "padding-line-between-statements": [
                "error",
                { blankLine: "always", prev: "*", next: "if" },
            ],
        },
    },
]);
