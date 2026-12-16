# Sajja — Application Architect · AI-Powered DevOps

Personal portfolio for Sudhakar Sajja, rebuilt from the Marketplace template `NaGuud2Bjj7UX7aomxnS9Z` with content from [autoshiftops.com](https://autoshiftops.com). It uses a dark terminal theme (ink background, signal-green accents, Space Grotesk / Inter / JetBrains Mono) and keeps the template's structure: a hero with a framed portrait, a project list with detail pages, credentials, writing, about, contact and 15-minute call booking.

## Stack

| Layer | Choice |
| --- | --- |
| Frontend | React 19, Vite, Tailwind 4, wouter |
| Backend | Express, tRPC, Drizzle ORM on managed MySQL |
| Auth | Manus OAuth (owner-only `/admin`) |
| Content source | `shared/brand.config.ts` (static text, links, theme) and the database (projects, profile, calls), seeded from `server/seed.ts` |

## Commands

```sh
pnpm install     # install dependencies
pnpm dev         # start the dev server on port 3000
pnpm check       # TypeScript typecheck
pnpm test        # vitest
pnpm build       # production build
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, status bar, projects, credentials, writing, about, contact + booking |
| `/work/:slug` | Project detail page |
| `/call/:token` | Private booking status page for the visitor |
| `/admin` | Owner dashboard: profile, projects, calls, status and CV upload |

## Content notes

All real-world content (bio, links, certifications, blog posts, CV, portrait, project covers) lives in `shared/brand.config.ts`, `server/seed.ts` and `client/public/`. See `CUSTOMIZE.md` for how to change it.
