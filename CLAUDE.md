# CLAUDE.md

Next.js + Contentful showcase site for the fictional "Unidentified Flying Developer". Turborepo monorepo with npm workspaces. See README.md for setup and details.

## Architecture

- `packages/ui`: all building blocks, grouped in `components/layout`, `blocks`, `primitives` and `features`. Plain props only, no data fetching, no knowledge of Contentful. Every component has a `<Name>.stories.tsx`.
- `apps/web/components/`: page layouts (`PageDefault`, `PageArticle`, `PageNotFound`) that compose `@ufd/ui` components for one route type. No data fetching, no stories.
- `apps/web/blocks/`: one async `<Name>Block.tsx` per page block that calls its `fetch.ts` and renders the `@ufd/ui` component. `registry.ts` maps each Contentful `__typename` to its block and fails typecheck when one is missing; `Block.tsx` picks the block. `markdown.ts` does the same for the Markdown version.
- `apps/web/contentful/<module>/`: `query.ts` (gql.tada), `normalize.ts` (returns the props of a component, plus `<name>ToMarkdown` that turns those props into Markdown), `fetch.ts` (cached data functions). `page/normalize.ts` only returns `{ typename, id }` references to blocks.
- `apps/web/app/`: routes only call `fetch.ts` and render a page layout with `<Block>` children.
- Inspector mode: components take an optional `inspect` prop (`Inspect<Field>` from `@ufd/ui/utils/inspect`) and spread it on the element that shows each field. Normalizers fill it with `inspectFields(preview, entryId, { prop: "contentfulFieldId" })`, which returns nothing outside preview. `apps/web/live-preview/LivePreview.tsx` starts the Contentful SDK in draft mode only.
- `apps/web/app/@modal/` is a parallel route slot in the root layout. `(.)missions/[slug]` intercepts client navigation to a mission and shows it in a `<dialog>`; a direct visit renders `app/missions/[slug]`. The slot's catch-all must be named `[[...slug]]` like the root route, or the build fails with "Ambiguous app routes".
- `apps/web/convex/`: Convex functions for the flying saucer fleet. `apps/web/fleet/` connects `@ufd/ui/features/flying-saucer/FlyingSaucer` to them. Nothing else uses Convex.
- Every function in `fetch.ts` uses `"use cache"`, `cacheLife("max")` and reads preview from `isPreview()`. Single entries are tagged with `cacheTag(...entryTagsIn(data))`. Collections (lists of articles, pages, questions) are tagged with `cacheTags.contentType(...)` for every type they render, because Next.js keeps at most 128 tags per cache entry. Article cards also get `cacheTags.articleCards()`.
- `apps/web/contentful/linked-from/` follows links between entries, uncached. `lookup.ts` checks whether a changed asset or focal image is shown on article cards (used by `app/api/revalidate`, which revalidates `articleCards` when the check fails). `preview-path.ts` walks up from any entry to the page or article that shows it (used by `app/api/draft`).

## Migrations

- Never edit a step that has been applied. Add the next number instead.
- After migrating, regenerate the GraphQL schema: `npm run contentful:schema -w web`.

## Code style

- Everything in the repo is in English.
- No comments unless truly necessary.
- No `index.ts` barrel files. Import from the file itself, e.g. `@ufd/ui/blocks/hero/Hero`.
- `const` arrow functions and braces on every `if` (enforced by ESLint).
- SCSS uses tokens and mixins from `@ufd/ui/styles` (`up(md)`, `content`), no hardcoded values.
- Do not add third-party dependencies without asking.
