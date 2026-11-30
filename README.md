<p align="center">
    <img src="apps/web/app/icon.svg" alt="Unidentified Flying Developer logo" width="120" />
</p>

<h1 align="center">Unidentified Flying Developer</h1>

<p align="center">
    A just-for-fun demo site for a fictional alien developer who lands on Earth to ship software.
    <br />
    <a href="https://ufd.jjurinovic.com"><strong>ufd.jjurinovic.com</strong></a>
</p>

<p align="center">
    <a href="https://github.com/jjurinovic/unidentified-flying-developer/actions/workflows/ci.yml"><img src="https://github.com/jjurinovic/unidentified-flying-developer/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

> [!NOTE]
> All content on the site, both text and images, is AI-generated. The site names every tool after a parody (Previous.jz for Next.js, TypeZorg for TypeScript, Planet Contentfull for Contentful, Starcel for Vercel); this README uses the real names.

It shows how a headless CMS site can be built end to end, from the content model to the components, caching and a few playful extras.

## What's inside

- 📄 **Pages and a blog from Contentful.** Editors build pages from blocks (hero, stats, timeline, FAQ, featured articles, call to action, rich text) and write articles. Publishing in Contentful revalidates exactly the pages that use the changed entry. A changed image only refreshes the article lists when an article actually uses it as its cover, found through Contentful's `linkedFrom`.
- 👀 **Draft preview.** Editors can see unpublished changes on the real site before publishing. Every content type uses the same preview URL, `/api/draft?secret=...&id={entry.sys.id}`; for a block, hero or SEO entry the site walks up its links to the page or article that shows it. Inside Contentful, inspector mode outlines every field on the page and opens it in the editor on click.
- 👽 **Ask the alien.** Visitors send questions through a form; they land in Contentful as drafts and show up on the site once answered.
- 🪐 **Mission map.** Made-up missions orbit a sun as planets. Clicking one opens its mission report in a modal through parallel and intercepting routes; the same URL opened directly is a full page.
- 🛸 **Flying saucer.** On desktop, visitors can fly a saucer around the page, see other pilots on the same page in real time and shoot at them.
- 🎯 **Shoot the 404.** The not-found page is a small game.
- 🔎 **SEO and machine-readable content.** Sitemap, robots.txt, canonical URLs, Open Graph share images, [`llms.txt`](https://llmstxt.org) and a Markdown version of every page (add `.md` to the URL or send `Accept: text/markdown`).
- 🧬 **Versioned content model.** Contentful content types are created and changed through migrations in the repo, not by hand.

## Tech stack

| Area      | Tools                                                                                                |
| --------- | ---------------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components), React 19                            |
| Content   | [Contentful](https://www.contentful.com) GraphQL API, typed with [gql.tada](https://gql-tada.0no.co) |
| Realtime  | [Convex](https://www.convex.dev), only for the flying saucer                                         |
| Styling   | SCSS Modules with shared design tokens                                                               |
| Tooling   | TypeScript, Turborepo, npm workspaces, ESLint, Prettier, Storybook                                   |
| Hosting   | Vercel, with GitHub Actions running format check, typecheck and lint on pushes to `main` and on PRs  |

## Getting started

Requires Node.js (version in `.nvmrc`) and npm.

```bash
npm install
cp apps/web/.env.example apps/web/.env.local   # then fill in the values
npm run dev                                    # http://localhost:3000
```

| Command                            | Description                                   |
| ---------------------------------- | --------------------------------------------- |
| `npm run build` / `start`          | Production build / serve it                   |
| `npm run typecheck`                | Type-check all packages                       |
| `npm run lint`                     | Lint all packages                             |
| `npm run format`                   | Format all files                              |
| `npm run storybook`                | Storybook on http://localhost:6006            |
| `npm run contentful:schema -w web` | Regenerate the GraphQL schema from Contentful |

## Environment variables

Next.js reads them from `apps/web/.env.local`; `apps/web/.env.example` lists them all. `NEXT_PUBLIC_` variables end up in client JavaScript, so never put secrets in them. Variables set by the hosting provider must also be listed under `tasks.build.env` in `turbo.json`.

| Variable                          | Where to find it                                                         |
| --------------------------------- | ------------------------------------------------------------------------ |
| `CONTENTFUL_SPACE_ID`             | Settings → General settings                                              |
| `CONTENTFUL_ENVIRONMENT`          | Usually `master`                                                         |
| `CONTENTFUL_ACCESS_TOKEN`         | Settings → API keys → Content Delivery API token                         |
| `CONTENTFUL_PREVIEW_ACCESS_TOKEN` | Settings → API keys → Content Preview API token                          |
| `CONTENTFUL_MANAGEMENT_TOKEN`     | Personal access token for a user that can only create `question` entries |
| `CONTENTFUL_PREVIEW_SECRET`       | Any random string, used in Contentful preview URLs                       |
| `CONTENTFUL_REVALIDATE_SECRET`    | Any random string, sent by the Contentful webhook                        |
| `SITE_URL`                        | Public URL; falls back to the Vercel domain or `localhost:3000`          |
| `NEXT_PUBLIC_CONVEX_URL`          | Written by `npm run convex:dev -w web`; in production, Convex dashboard  |

## UI package

`packages/ui` contains all components and SCSS design tokens, with plain props and no knowledge of Contentful. Each component has a Storybook story (`npm run storybook`).

## Contentful migrations

Migrations live in `packages/migrations/migrations/`, one file per content type, using [`contentful-migration`](https://github.com/contentful/contentful-migration).

```bash
cp packages/migrations/.env.example packages/migrations/.env.local   # add a token that can edit the content model
npm run migrate:new -- blogPost   # creates migrations/blogPost.ts
npm run migrate:status            # lists applied [x] and pending [ ] steps
npm run migrate                   # runs pending steps, asks before each schema change
```

Add the new file to `migrations/index.ts`. Never edit a step that has been applied; add the next number instead.

### Cleaning up questions

The Ask the alien form stores anonymous questions as drafts through the Management API. The site promises that unanswered ones are deleted after 30 days:

```bash
npm run questions:cleanup          # lists unanswered questions older than 30 days
npm run questions:cleanup -- --yes # deletes them
```

The `Clean up questions` GitHub workflow runs this every day at 03:14 UTC. It needs the repository secrets `CONTENTFUL_SPACE_ID`, `CONTENTFUL_ENVIRONMENT` and `CONTENTFUL_MANAGEMENT_TOKEN`. This token is not the one the site uses: it has to read and delete `question` entries.
