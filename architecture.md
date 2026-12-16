# Architecture

## Overview

Single web app (React 19 + Vite + Tailwind 4 on the client, Express + tRPC on the server, Drizzle ORM on managed MySQL). Content is split between static brand configuration (`shared/brand.config.ts`), a database (projects, profile, calls) seeded from `server/seed.ts`, and files in `client/public/`.

```
client/
  src/
    components/    Hero, Projects, Sections (About/Credentials/Writing/Contact), CallBooking, site (nav/footer/icons)
    pages/         Home, ProjectDetail, CallStatus, Admin, NotFound
    lib/           trpc client, hooks, time helpers, metrics
    site.css       template styles re-themed to the AutoShiftOps palette
  public/
    images/        sajja-portrait.webp (hero)
    work/          7 terminal-style project covers (1600x1000 webp)
    certs/         5 certification badge PNGs
    cv/            sudhakar-sajja-resume.pdf
    brand/         mark.svg, PNG favicons
    manus-routes.json
server/
  seed.ts          SEED_VERSION 2: real profile + 7 projects
  bootstrap.ts     migrate + versioned upgrade from template v1 sample data
  routers.ts       tRPC: portfolio.home/project, calls.*, admin.*
shared/
  brand.config.ts  single source of truth for identity, links, theme, fonts
  slots.ts         call-slot time math
drizzle/schema.ts  users, profile, projects, calls, call_events, site_meta
```

## Content flow

`shared/brand.config.ts` is read by the Vite `brand-html` plugin at build time, which injects CSS variables (theme, fonts) and document metadata (title, meta). Client components import it directly for static text. Projects and the profile come from the database via tRPC (`portfolio.home`, `portfolio.project`) and are edited in `/admin`; the bootstrap upgrades the seeded template sample data to the owner's real content.

## Design

**Design movement**: terminal / developer-console minimalism (AutoShiftOps house style).

**Core principles**: terminal cues over decoration; dense but calm reading surfaces; one accent for "signal" (green), one for action (blue); monospace labels.

**Color philosophy**: deep ink backgrounds (#0B0F14 → #121922) keep the content calm and technical; signal green (#4FD1A5) means live, verified, open; blue (#4F8DFD) is the action color for buttons; violet is a rare third accent.

**Layout paradigm**: editorial sections with a wide left column and sticky side rail (project detail); hero is a two-column split (framed portrait vs terminal editor).

**Signature elements**: terminal-window frame around the portrait; `$`/`ls ~/...` eyebrow labels above section titles; thin status bar with a pulsing green dot.

**Interaction**: buttons lift slightly, links shift color to signal green, result bars animate into view, the terminal caret blinks (all disabled under `prefers-reduced-motion`).

**Typography**: Space Grotesk (display), Inter (body), JetBrains Mono (labels, numbers).

**Brand essence**: "DevOps engineer's toolbox, shown as a terminal." Curious, pragmatic, precise.

**Brand voice**: short, factual, first-person engineering voice. e.g. "Building something similar?" / "Open to conversations about DevOps consulting…".

**Wordmark**: `sajja▌` mono wordmark with a blinking caret and a pulsing green dot.

**Signature color**: signal green #4FD1A5.
