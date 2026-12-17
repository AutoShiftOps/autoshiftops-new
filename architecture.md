# Architecture

## Overview

Static GitHub Pages portfolio (React 19 + Vite + Tailwind 4). The Pages runtime has no server, database, auth, or runtime API dependency. Public content is compiled at build time from `shared/brand.config.ts` and curated project/profile data in `server/seed.ts`; files are served from `client/public/`.

```
client/
  src/
    components/    Hero, Projects, Sections (About/Resume/Credentials/Writing/Contact), CallBooking, site (nav/footer/icons)
    pages/         Home, ProjectDetail, NotFound
    lib/           static portfolio snapshot, base-path helpers, hooks, metrics
    site.css       template styles re-themed to the AutoShiftOps palette
  public/
    images/        sajja-portrait.webp (hero)
    work/          7 terminal-style project covers (1600x1000 webp)
    certs/         5 certification badge PNGs
    cv/            sudhakar-sajja-resume.pdf
    brand/         mark.svg, PNG favicons
    manus-routes.json
server/
  seed.ts          Curated public profile + 7 projects used to build the static snapshot
  routers.ts       Legacy server implementation; not part of the Pages runtime
shared/
  brand.config.ts  single source of truth for identity, links, theme, fonts
  slots.ts         call-slot time math
drizzle/schema.ts  users, profile, projects, calls, call_events, site_meta
```

## Static content flow

`shared/brand.config.ts` is read by the Vite `brand-html` plugin at build time, which injects CSS variables (theme, fonts) and document metadata (title, meta). Client components import it directly for static text. `client/src/lib/staticPortfolio.ts` compiles the curated profile and project entries from `server/seed.ts` into the browser bundle, including repository links and project detail copy. This is a build-time snapshot, not live GitHub repository discovery. To change content, edit the source, validate, and push to `main`.

The homepage sequence is hero/status note, credentials, projects, writing, about, resume, then contact; the five verified credential cards are a compact early trust signal. The first-party blog is built from the 68 Markdown files in `blog-source/_posts` with Jekyll and overlaid onto Vite's static output. The Jekyll archive paginates at 12 posts per page and embeds lightweight metadata for all posts so `blog-source/assets/blog-archive.js` can filter the complete archive by topic without losing pagination. Both archive and article layouts inherit `blog-source/_layouts/default.html` for shared styles, metadata, header, and footer; article pages show a sticky return-to-archive link. The deployment workflow validates all 68 article routes, all six archive pages, and the archive-filter script before publishing `dist/public`. A separate GitHub Actions workflow crawls the live domain weekly, after successful Pages deployments, and on demand; it checks first-party pages and resources plus outbound HTTP links, records details in the job summary, and uploads a 14-day JSON report. The Pages runtime omits `/admin`, call booking, call-status, and all tRPC/auth providers. The contact section uses email instead of saving call requests and retains the external writing-platform links.

## Design

**Design movement**: terminal / developer-console minimalism (AutoShiftOps house style).

**Core principles**: terminal cues over decoration; dense but calm reading surfaces; one accent for "signal" (green), one for action (blue); monospace labels.

**Color philosophy**: deep ink backgrounds (#0B0F14 → #121922) keep the content calm and technical; signal green (#4FD1A5) means live, verified, open; blue (#4F8DFD) is the action color for buttons; violet is a rare third accent.

**Layout paradigm**: editorial sections with a wide left column and sticky side rail (project detail); hero is a two-column split (framed portrait vs terminal editor).

**Signature elements**: terminal-window frame around the portrait; `$`/`ls ~/...` eyebrow labels above section titles; thin status bar with a pulsing green dot. The AutoShiftOps SVG mark appears in navigation and footer, and beside the dedicated Resume download.

**Interaction**: buttons lift slightly, links shift color to signal green, result bars animate into view, the terminal caret blinks (all disabled under `prefers-reduced-motion`).

**Typography**: Space Grotesk (display), Inter (body), JetBrains Mono (labels, numbers). Desktop display sizing is fluid and restrained (hero capped near 72px; section titles 42–56px) with tighter section rhythm; editor tags and actions use separate responsive grid columns and tags may wrap.

**Brand essence**: "DevOps engineer's toolbox, shown as a terminal." Curious, pragmatic, precise.

**Brand voice**: short, factual, first-person engineering voice. e.g. "Building something similar?" / "Open to conversations about DevOps consulting…".

**Wordmark**: AutoShiftOps mark paired with the wordmark; the logo mark is reused in the dedicated Resume panel to make the download placement feel part of the brand.

**Signature color**: signal green #4FD1A5.
