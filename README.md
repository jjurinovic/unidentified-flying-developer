# Unidentified Flying Developer

A monorepo with a Next.js app, SCSS Modules and Turborepo. Runtime dependencies are Next.js, React and Convex (only for the flying saucer fleet). Tooling: Sass, TypeScript, Turborepo, ESLint, Prettier and `contentful-migration` (migrations package only).

## Prerequisites

- Node.js (version is in `.nvmrc`; with nvm: `nvm use`)
- npm

## Getting started

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # then fill in the values
npm run dev        # http://localhost:3000
```

| Command                            | Description                                             |
| ---------------------------------- | ------------------------------------------------------- |
| `npm run dev`                      | Start the dev server                                    |
| `npm run build`                    | Production build                                        |
| `npm run start`                    | Serve the production build                              |
| `npm run typecheck`                | Type-check all packages                                 |
| `npm run lint`                     | Lint all packages (ESLint)                              |
| `npm run format`                   | Format all files (Prettier)                             |
| `npm run contentful:schema -w web` | Regenerate the GraphQL schema and types from Contentful |

All commands run through Turborepo, so results are cached in `.turbo/`.

## Environment variables

Next.js loads `.env*` files from `apps/web/`, not from the repo root.

| File                    | Committed | Purpose                                  |
| ----------------------- | --------- | ---------------------------------------- |
| `apps/web/.env.example` | yes       | Template listing every required variable |
| `apps/web/.env.local`   | no        | Your real values and secrets             |

- Variables without a prefix are server-only.
- Variables prefixed with `NEXT_PUBLIC_` are bundled into client JavaScript and visible to anyone. Never put secrets in them.
- When adding a variable, add it to `.env.example` too. If it is set by CI or the hosting provider, also list it under `tasks.build.env` in `turbo.json`, otherwise Turborepo will not pass it to the build.

### Contentful

| Variable                          | Where to find it                                           |
| --------------------------------- | ---------------------------------------------------------- |
| `CONTENTFUL_SPACE_ID`             | Settings → General settings                                |
| `CONTENTFUL_ENVIRONMENT`          | Usually `master`                                           |
| `CONTENTFUL_ACCESS_TOKEN`         | Settings → API keys → Content Delivery API token           |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Settings → API keys → Content Preview API token            |
| `CONTENTFUL_MANAGEMENT_TOKEN`     | Personal access token, see [Ask the alien](#ask-the-alien) |

### Site

| Variable   | Where to find it                                                                                                                 |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL` | The public URL, e.g. `https://example.com`. On Vercel it falls back to the production domain, locally to `http://localhost:3000` |

### Convex

| Variable                 | Where to find it                                                            |
| ------------------------ | --------------------------------------------------------------------------- |
| `NEXT_PUBLIC_CONVEX_URL` | Written by `npm run convex:dev -w web`; in production, the Convex dashboard |

## Structure

```
apps/
    web/                    Next.js app (App Router)
        app/                  routes, layout, global styles
        components/           page components that compose @ufd/ui for one route type
        convex/               Convex functions for the flying saucer fleet
        fleet/                connects the flying saucer to Convex
packages/
    eslint-config/          shared ESLint configs (base, react, next)
    migrations/             Contentful migrations (content types, entries)
    ui/                     React components and design tokens, CMS-agnostic
    typescript-config/      shared tsconfig presets
```

## UI package

`packages/ui` holds every component, with plain props and no knowledge of Contentful. Import a component straight from its file:

```ts
import { Hero, type HeroProps } from "@ufd/ui/blocks/hero/Hero";
```

```
packages/ui/
    components/
        layout/               header, footer, preview banner
        blocks/               page blocks, one per Contentful block type
        primitives/           small reusable pieces (button, image, brand, ufo, rich text, article card)
        features/             interactive extras (flying saucer, Shoot the 404, console greeting)
        <group>/<name>/<Name>.tsx, <Name>.module.scss
    styles/
        _breakpoints.scss     $breakpoints map, up(), down(), between()
        _colors.scss
        _spacing.scss         spacing scale, content and text widths, gutter
        _radii.scss
        _typography.scss      font families, sizes, weights, line heights
        _mixins.scss          content(), focus-ring, reset-list, visually-hidden
        _index.scss           forwards all of the above
    utils/
    .storybook/               Storybook config, fixtures and sample images
```

Every stylesheet pulls in the whole design system with one line:

```scss
@use "../../../styles" as *; // inside packages/ui
@use "@ufd/ui/styles" as *; // from an app

.title {
    color: $color-accent;
    font-size: $font-size-xl;

    @include up(md) {
        font-size: $font-size-display;
    }
}
```

### Storybook

Every component has a `<Name>.stories.tsx` next to it, grouped like the folders: Layout, Blocks, Primitives and Features. Stories use shared fixtures from `.storybook/fixtures.ts`, so they render without Contentful. The accessibility addon runs on every story.

```bash
npm run storybook         # dev server on http://localhost:6006
npm run build-storybook   # static build in packages/ui/storybook-static
```

## Web app

`apps/web` is a Next.js App Router app with [Cache Components](https://nextjs.org/docs/app/getting-started/caching) enabled. Content comes from the Contentful GraphQL API through plain `fetch`; queries are typed with [gql.tada](https://gql-tada.0no.co).

```
apps/web/
    app/                      routes: /[[...slug]] (home and pages), /blog/[slug], /api/draft, /api/revalidate,
                              sitemap.xml, robots.txt, llms.txt, error and global-error,
                              md/ (Markdown versions of pages and articles)
    components/
        page-default/         PageDefault: hero, title and the blocks passed as children
        page-article/         PageArticle: a blog article
        page-not-found/       PageNotFound: the 404 page with the Shoot the 404 game
        page-error/           PageError: the error page with a retry button
    blocks/
        Block.tsx             picks the block for a Contentful __typename
        registry.ts           __typename → block component
        markdown.ts           __typename → Markdown for the block
        stats/StatsBlock.tsx  fetches its data and renders the @ufd/ui component, one folder per block
    contentful/
        shared/               GraphQL client, cache tags, preview, image/link/rich text normalizers
        page/                 query.ts, normalize.ts, fetch.ts
        article/              query.ts, normalize.ts, fetch.ts
        ...                   one folder per content type
packages/ui/components/       components with plain props, no knowledge of Contentful
```

Each Contentful module has three files:

- `query.ts`: gql.tada queries and fragments, typed from the Contentful schema.
- `normalize.ts`: pure functions that turn query results into component props. This is the only place that knows the shape of Contentful data. It also exports `<name>ToMarkdown`, which turns those same props into Markdown, so the Markdown version always shows what the page shows.
- `fetch.ts`: cached data functions (`"use cache"`, cache tags, preview) that the routes call.

Routes only call `fetch.ts` and render a page layout from `apps/web/components/`. The page query returns the blocks as `{ typename, id }` references, and the route renders a `<Block>` for each. `Block` looks up the block in `blocks/registry.ts`; every block is an async server component that loads its own data through its `fetch.ts`, so sibling blocks load in parallel and each has its own cache tags. A block whose entry is missing renders nothing. The UI package itself stays free of routing and CMS concerns, so it can be developed and tested without a CMS.

### Adding a page block

1. Add the content type in `packages/migrations/migrations/<name>.ts` and a `page:<next>` step that allows it in `page.blocks`. Run the migration and regenerate the schema.
2. Add the `@ufd/ui` component with its stories.
3. Add `apps/web/contentful/<name>/` with `query.ts`, `normalize.ts` and `fetch.ts`.
4. Add `<name>ToMarkdown` to `normalize.ts`.
5. Add `apps/web/blocks/<name>/<Name>Block.tsx` and register it in `blocks/registry.ts` and `blocks/markdown.ts`. Until it is registered in both, typecheck fails with the missing `__typename`.

### GraphQL types

Queries are written with gql.tada, so their result types come straight from the schema in `contentful/schema.graphql`, which is generated from Contentful. After running migrations, regenerate it:

```bash
npm run contentful:schema -w web
```

For autocomplete and validation inside `graphql(...)` in VS Code, select the workspace TypeScript version (Command Palette → "TypeScript: Select TypeScript Version").

### Caching and revalidation

Data functions use `"use cache"` with `cacheLife("max")` and are tagged with the id of every Contentful entry and asset in the response (`contentful:entry:<id>`), plus the content type of the query (`contentful:type:<id>`). Publishing anything in Contentful revalidates exactly the pages that use it.

In `next dev` the `max` profile is redefined in `next.config.ts` to revalidate after one second, so published changes show up on the second reload without a revalidation webhook. It is not `revalidate: 0`, because that turns cached data into uncached data and the dev server then reports the layout as blocking prerendering. Production keeps the built-in `max` profile.

The content routes (`[[...slug]]` and `blog/[slug]`) export `instant = false`. Reading `params` inside `<Suspense>` would make navigation between pages instant, but a missing slug would then stream a not-found page with status 200. The data is cached, so waiting for it is fast, and missing pages keep a real 404.

Set up a webhook in Contentful (Settings → Webhooks):

| Setting  | Value                                                                |
| -------- | -------------------------------------------------------------------- |
| URL      | `POST https://<your-site>/api/revalidate`                            |
| Triggers | Entry and Asset: Publish, Unpublish, Delete                          |
| Filter   | Environment ID equals the environment the site reads from            |
| Header   | Secret header `x-revalidate-secret` = `CONTENTFUL_REVALIDATE_SECRET` |

### Sitemap, robots, llms.txt and errors

`app/sitemap.ts` lists every page and article, without the ones whose SEO entry has `noIndex`, with the publish date as `lastmod`. It reads `getSitemapEntries` from `contentful/sitemap/fetch.ts`, so it is prerendered and revalidated by the same webhook as the pages. `app/robots.ts` allows everything except `/api/` and points to the sitemap; on Vercel preview deployments (`VERCEL_ENV=preview`) it disallows everything so they are not indexed. Both use `SITE_URL` at build time, which is also the `metadataBase` in the root layout.

`app/llms.txt/route.ts` serves [`/llms.txt`](https://llmstxt.org): the site name and tagline from Site settings, then the pages (home first) and the articles (newest first) as Markdown links with their SEO description or teaser. Entries with `noIndex` are left out. The data comes from `contentful/llms/fetch.ts`, so the file is prerendered and revalidated like the sitemap.

Every page and article also has a Markdown version: add `.md` to the URL (`/about.md`, `/blog/<slug>.md`, and `/index.md` for the home page). Rewrites in `next.config.ts` map these to the route handlers in `app/md/`, which load the page with the same `fetch.ts` functions and render it with the `<name>ToMarkdown` functions from each module. Blocks are rendered through `blocks/markdown.ts`. The HTML pages point to their Markdown version with `<link rel="alternate" type="text/markdown">`, and `llms.txt` links to the Markdown versions. Shared helpers, including rich text to Markdown, are in `contentful/shared/markdown.ts`.

`app/error.tsx` catches errors inside the root layout, for example a failed Contentful query, and shows `PageError` with the header and footer still in place. `app/global-error.tsx` covers errors in the root layout itself and renders its own `<html>` with the same page.

### Preview

Draft Mode bypasses all caches and switches queries to the Preview API. Add preview URLs in Contentful (Settings → Content preview):

| Content type | Preview URL                                                                           |
| ------------ | ------------------------------------------------------------------------------------- |
| Page         | `https://<your-site>/api/draft?secret=<secret>&type=page&slug={entry.fields.slug}`    |
| Article      | `https://<your-site>/api/draft?secret=<secret>&type=article&slug={entry.fields.slug}` |

`<secret>` is `CONTENTFUL_PREVIEW_SECRET`. A banner with an "Exit preview" button is shown while Draft Mode is on.

### Ask the alien

The Ask the alien block shows a form for visitor questions and a log of the answered ones. The `submitQuestion` server action in `contentful/ask-the-alien/actions.ts` validates the form and saves each question as a **draft** `question` entry through the Content Management API. The optional email is only for replying privately and is never queried for the site. An editor writes the answer and publishes the entry; only published questions with an answer are shown, and the revalidation webhook refreshes the log through the `contentful:type:question` tag.

Spam protection is a hidden honeypot field (bots get a fake success), a minimum of three seconds between page load and submit, and server-side length and format checks.

`CONTENTFUL_MANAGEMENT_TOKEN` can write to the space, so it must stay server-only. In production, create it for a dedicated Contentful user whose role can only create `question` entries, not for a space admin.

### Flying saucer

On desktop, a saucer docks in the bottom right corner of every page. Visitors open a short briefing, enter a pilot name (remembered in `localStorage`), press Fly and steer it with the arrow keys or WASD; holding space beams up whatever is below, and X shoots in the direction of flight. `FlyingSaucer` in `@ufd/ui` only knows about props: the number of pilots for the badge, the other ships to draw, the damage and state of the own ship, and callbacks for takeoff, movement, firing, hits and landing.

`fleet/Fleet.tsx` connects it to [Convex](https://www.convex.dev) so pilots on the same page see each other:

- Visitors who are not flying never open a WebSocket. The badge comes from a single HTTP query (`ships.count`) on page load and after landing.
- On takeoff, a `ConvexClient` subscribes to `ships.list` for the current path and sends `ships.move` at most five times per second, only when the ship moved, plus a heartbeat every five seconds. Other ships are interpolated between updates.
- Landing, closing the tab or leaving the page calls `ships.land`. Ships that stopped sending are hidden after twelve seconds and deleted by the next takeoff.
- Firing calls `ships.fire`, which stores the time and direction of the last shot so other pilots can draw it from that ship. Shots are simulated locally and only the shooter checks for hits, then calls `ships.hit`. The server rejects hits from destroyed ships, between pages, too far apart vertically or more than two seconds after the last shot.
- Ships take two hits. The first one leaves them sputtering, the second one blows them up: the server stops accepting their `ships.move` calls, the pilot is sent back to the dock right after the explosion and landing removes the wreck.
- Every ship shows its pilot name underneath. `ships.move` sends it along, trimmed to 20 characters on the server, and moves without a name are ignored.
- Positions are stored as a fraction of the viewport width and pixels from the top of the document, so ships line up roughly across screen sizes.

Without `NEXT_PUBLIC_CONVEX_URL` the saucer still flies, just alone.

```bash
npm run convex:dev -w web      # first run: log in and create a project, then keeps functions in sync
npm run convex:deploy -w web   # push functions to the production deployment
```

`convex/_generated/` is generated by `convex:dev` and committed, so the app typechecks without a deployment.

## Contentful migrations

Migrations live in `packages/migrations/migrations/`, one file per content type. Content model changes use Contentful's official [`contentful-migration`](https://github.com/contentful/contentful-migration) library; entry changes use a small `fetch` client. It is a dev dependency of the migrations package only.

```bash
cp packages/migrations/.env.example packages/migrations/.env.local   # add CONTENTFUL_MANAGEMENT_TOKEN
npm run migrate:new -- blogPost        # creates migrations/blogPost.ts
npm run migrate:status                 # lists applied [x] and pending [ ] steps
npm run migrate                        # runs pending steps, asks before each schema change
npm run migrate -- --yes               # same, without confirmation (CI)
```

Cropped images (hero background, article cover, author photo, share image) link to an `imageWithFocalPoint` entry instead of an asset. That content type is created by the Image Focal Point app, not by a migration, so install the app in a new environment before running migrations. The focal point is stored in pixels and becomes `object-position` on the site and the `f` focus area of the share image.

Each content type has its own file that returns its id and numbered steps:

```ts
// migrations/person.ts
import type { ComponentMigration } from "../src/types.ts";

export const getPersonMigration = (): ComponentMigration => ({
    component: "person",
    migrations: {
        1: (migration) => {
            const person = migration
                .createContentType("person")
                .name("Person")
                .displayField("name");

            person.createField("name").name("Name").type("Symbol").required(true);
        },
        2: {
            migrate: (migration) => {
                migration.editContentType("person").createField("bio").name("Bio").type("Text");
            },
            // Optional: entry changes, run after `migrate` is applied.
            content: async (client) => {
                await client.upsertEntry("jane", "person", { name: "Jane", bio: "..." });
            },
        },
    },
});
```

`migrations/index.ts` lists every component to run, in order:

```ts
export const migrations: ComponentMigration[] = [getPersonMigration(), getBlogPostMigration()];
```

- A step is either a schema function or `{ migrate, content }`. Schema changes are shown as a plan and applied only after you confirm.
- Steps run component by component in the order of `index.ts`, and within a component by ascending key. List content types that others link to first.
- Content type names start with their group, so Contentful lists them together: `⚙️ Settings`, `🏷️ Taxonomy`, `📄 Page` or `🧱 Block`. An item that only lives inside a block also names that block, e.g. `🧱 Block › Stats › Stat`.
- Applied steps are recorded as `person:1`, `person:2`... in a `migrationLog` content type, created on the first run. That way the whole team and every environment share the same history.
- See the [contentful-migration reference](https://github.com/contentful/contentful-migration#reference-documentation) for everything the schema API can do (editing and moving fields, changing field ids, `transformEntries`, `deriveLinkedEntries`, editor interfaces).
- Applied migrations are recorded as entries of a `migrationLog` content type, created on the first run. That way the whole team and every environment share the same history.
- Declining a plan stops the run; that step and later ones stay pending. A step that fails is not recorded and runs again next time, so prefer `upsertEntry` over `createEntry` in `content`.
- Never edit a step that has already been applied. Add the next number instead.
- `CONTENTFUL_ENVIRONMENT` picks the target. Try migrations on a sandbox environment before running them on `master`.
- The management token has full write access. It lives only in `packages/migrations/.env.local`; the web app never loads it.

## Adding a package to `packages/`

1. Create a folder with a `package.json` named `@ufd/<name>`.
2. Add it as a dependency in `apps/web/package.json` (`"@ufd/<name>": "*"`) and run `npm install`.
3. If the package exports TS/SCSS source, add it to `transpilePackages` in `apps/web/next.config.ts`.
