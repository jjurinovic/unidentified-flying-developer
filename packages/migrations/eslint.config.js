import { defineConfig } from "eslint/config";
import base from "@ufd/eslint-config/base";
import globals from "globals";

export default defineConfig([
    base,
    {
        languageOptions: {
            globals: globals.node,
        },
    },
]);
