# Unidentified Flying Developer

A monorepo with a Next.js app, SCSS Modules and Turborepo. Apart from Next.js, React, Sass, Turbo and TypeScript, it uses no other third-party libraries.

## Prerequisites

- Node.js (version is in `.nvmrc`; with nvm: `nvm use`)
- npm

## Getting started

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # then fill in the values
npm run dev        # http://localhost:3000
```

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Production build                   |
| `npm run start`     | Serve the production build         |
| `npm run typecheck` | Type-check all packages            |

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

| Variable                          | Where to find it                                      |
| --------------------------------- | ----------------------------------------------------- |
| `CONTENTFUL_SPACE_ID`             | Settings → General settings                           |
| `CONTENTFUL_ENVIRONMENT`          | Usually `master`                                      |
| `CONTENTFUL_ACCESS_TOKEN`         | Settings → API keys → Content Delivery API token      |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Settings → API keys → Content Preview API token       |
| `CONTENTFUL_MANAGEMENT_TOKEN`     | Settings → CMA tokens (scripts only, never the app)   |

## Structure

```
apps/
  web/                    Next.js app (App Router)
    app/                  routes, layout, global styles
    styles/               SCSS importable from any module
packages/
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

## Adding a package to `packages/`

1. Create a folder with a `package.json` named `@ufd/<name>`.
2. Add it as a dependency in `apps/web/package.json` (`"@ufd/<name>": "*"`) and run `npm install`.
3. If the package exports TS/SCSS source, add it to `transpilePackages` in `apps/web/next.config.ts`.
