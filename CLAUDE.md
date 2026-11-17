# CLAUDE.md

Next.js + Contentful showcase site for the fictional "Unidentified Flying Developer". Turborepo monorepo with npm workspaces. See README.md for setup and details.

## Architecture

- `packages/ui`: all components. Plain props only, no data fetching, no knowledge of Contentful. Every component has a `<Name>.stories.tsx`.
- `apps/web/contentful/<module>/`: `query.ts` (gql.tada), `normalize.ts` (returns the props of a `@ufd/ui` component), `fetch.ts` (cached data functions).
- `apps/web/app/`: routes only call `fetch.ts` and render `@ufd/ui` components.
- Every function in `fetch.ts` uses `"use cache"`, `cacheLife("max")`, `cacheTag(...entryTagsIn(data))` and reads preview from `isPreview()`.

## Migrations

- Never edit a step that has been applied. Add the next number instead.
- After migrating, regenerate the GraphQL schema: `npm run contentful:schema -w web`.

## Code style

- Everything in the repo is in English.
- No comments unless truly necessary.
- No `index.ts` barrel files. Import from the file itself, e.g. `@ufd/ui/hero/Hero`.
- `const` arrow functions and braces on every `if` (enforced by ESLint).
- SCSS uses tokens and mixins from `@ufd/ui/styles` (`up(md)`, `content`), no hardcoded values.
- Do not add third-party dependencies without asking.
