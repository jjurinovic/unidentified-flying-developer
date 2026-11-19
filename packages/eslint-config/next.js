import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import base from "./base.js";

export default defineConfig([
    base,
    nextVitals,
    nextTypescript,
    globalIgnores([
        "out/**",
        "next-env.d.ts",
        "contentful/graphql-env.d.ts",
        "convex/_generated/**",
    ]),
]);
