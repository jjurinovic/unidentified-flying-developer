# Unidentified Flying Developer

A monorepo with a Next.js app, SCSS Modules and Turborepo. Runtime dependencies are only Next.js and React. Tooling: Sass, TypeScript, Turborepo, ESLint, Prettier and `contentful-migration` (migrations package only).

## Prerequisites

- Node.js (version is in `.nvmrc`; with nvm: `nvm use`)
- npm

## Getting started

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # then fill in the values
npm run dev        # http://localhost:3000
```

| Command             | Description                 |
| ------------------- | --------------------------- |
| `npm run dev`       | Start the dev server        |
| `npm run build`     | Production build            |
| `npm run start`     | Serve the production build  |
| `npm run typecheck` | Type-check all packages     |
| `npm run lint`      | Lint all packages (ESLint)  |
| `npm run format`    | Format all files (Prettier) |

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

| Variable                          | Where to find it                                 |
| --------------------------------- | ------------------------------------------------ |
| `CONTENTFUL_SPACE_ID`             | Settings → General settings                      |
| `CONTENTFUL_ENVIRONMENT`          | Usually `master`                                 |
| `CONTENTFUL_ACCESS_TOKEN`         | Settings → API keys → Content Delivery API token |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Settings → API keys → Content Preview API token  |

## Structure

```
apps/
    web/                    Next.js app (App Router)
        app/                  routes, layout, global styles
        styles/               SCSS importable from any module
packages/
    eslint-config/          shared ESLint configs (base, react, next)
    migrations/             Contentful migrations (content types, entries)
    ui/                     shared React components and design tokens
    typescript-config/      shared tsconfig presets
```

## Styling

Each component has its own `*.module.scss`. Import variables and mixins like this:

```scss
@use "variables" as *;

.title {
    color: $color-accent;

    @include md-up {
        font-size: 2.5rem;
    }
}
```

`"variables"` is resolved through `sassOptions.loadPaths` in `apps/web/next.config.ts`. Design tokens (colors, spacing, breakpoints) live in one place: `packages/ui/src/styles/_tokens.scss`.

## Contentful migrations

Migrations live in `packages/migrations/migrations/`, one file per content type. Content model changes use Contentful's official [`contentful-migration`](https://github.com/contentful/contentful-migration) library; entry changes use a small `fetch` client. It is a dev dependency of the migrations package only.

```bash
cp packages/migrations/.env.example packages/migrations/.env.local   # add CONTENTFUL_MANAGEMENT_TOKEN
npm run migrate:new -- blogPost        # creates migrations/blogPost.ts
npm run migrate:status                 # lists applied [x] and pending [ ] steps
npm run migrate                        # runs pending steps, asks before each schema change
npm run migrate -- --yes               # same, without confirmation (CI)
```

Each content type has its own file that returns its id and numbered steps:

```ts
// migrations/person.ts
import type { ComponentMigration } from "../src/types.ts";

export function getPersonMigration(): ComponentMigration {
    return {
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
    };
}
```

`migrations/index.ts` lists every component to run, in order:

```ts
export const migrations: ComponentMigration[] = [getPersonMigration(), getBlogPostMigration()];
```

- A step is either a schema function or `{ migrate, content }`. Schema changes are shown as a plan and applied only after you confirm.
- Steps run component by component in the order of `index.ts`, and within a component by ascending key. List content types that others link to first.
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
