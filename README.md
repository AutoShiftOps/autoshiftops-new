# Sajja — Application Architect · AI-Powered DevOps

Personal portfolio for Sudhakar Sajja, rebuilt from the Marketplace template `NaGuud2Bjj7UX7aomxnS9Z` with content from [autoshiftops.com](https://autoshiftops.com). It uses a dark terminal theme (ink background, signal-green accents, Space Grotesk / Inter / JetBrains Mono) and keeps the template's public structure: a hero with a framed portrait, project cards and detail pages, credentials, writing, about, CV and email contact.

## Stack

| Layer | Choice |
| --- | --- |
| Frontend | React 19, Vite, Tailwind 4, wouter |
| Hosting | GitHub Pages via GitHub Actions |
| Content source | `shared/brand.config.ts` and curated project/profile data in `server/seed.ts` |

The public Pages build is static; it does not run the retained Express/tRPC/database code, owner `/admin`, or database-backed call booking. The contact section uses a direct email link. Projects link to their repositories but are curated build-time content, not live GitHub discovery.

## Commands

```sh
pnpm install          # install dependencies
pnpm dev              # start the local development server
pnpm check            # TypeScript typecheck
pnpm test             # run Vitest
pnpm build:static     # build static frontend into dist/public
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, status, projects, credentials, writing, about, CV and contact |
| `/work/:slug` | Project detail page |

## Content notes

Branding, links, credentials and writing live in `shared/brand.config.ts`; project descriptions and repository links are in `server/seed.ts`; images and the CV live in `client/public/`. To update the deployed content, edit source and push to `main`; the Actions workflow rebuilds the site. See `CUSTOMIZE.md` for details.

The custom domain is configured in the repository's **Settings → Pages**. Keep `client/public/CNAME` in place: it signals the workflow to build asset and route URLs from the domain root rather than the repository subpath.
