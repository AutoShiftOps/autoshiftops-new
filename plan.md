# Priya Nair — developer portfolio template (T23-B)

## What it is

One-person job-hunting portfolio for front-end, full-stack and mobile engineers. A recruiter opens the
link, sees who Priya is, what she builds and whether she is open to work, filters 3–6 projects by type,
opens one to see the background, role, process images and result numbers, then downloads a one-page CV
or books a 15-minute call. Priya runs everything from `/admin`.

## Implementation approach

- Stack: the web-db-user starter (React 19 + Vite + Tailwind 4 on the client, Express + tRPC + Drizzle/MySQL on
  the server, Manus OAuth for the owner).
- All brand/business facts live in `shared/brand.config.ts` (name, role, city, contact links, call slots, time
  zone, theme colors, fonts, SEO, skills, experience, project types). Theme colors become CSS variables at
  startup (`client/src/lib/theme.ts`).
- Database tables: `profile` (open-to-work status, status note, CV file), `projects` (ordered, visible,
  featured, JSON columns for changes / process images / results / stack), `calls` (15-minute call requests with a
  private token), `call_events` (status history), `site_meta` (seed version).
- Startup runs the checked-in Drizzle migrations, then `server/seed.ts` once (guarded by `site_meta.seed_version`),
  so a copied project opens with the same sample content.
- Public tRPC: `portfolio.home`, `portfolio.project(slug)`, `calls.slots`, `calls.request`, `calls.byToken`,
  `calls.cancel`, `calls.reschedule`, `calls.acceptProposal`. Admin tRPC (role `admin` only): profile status and
  CV upload, project create/update/delete/reorder/toggle, image upload, call confirm/propose/decline.
- New call requests and visitor changes send a Manus owner notification (failures never break the request).
- Call slots: weekday times defined in the config in Priya's time zone, converted to UTC in `shared/slots.ts`
  (shared by client and server). Taken slots are hidden; the server re-checks before saving.
- Owner access: Manus login; only users whose role is `admin` (the project owner, set from the platform owner id)
  can open `/admin`. Nobody becomes admin by signing in first.
- Images: hero portrait from the reference zip; project covers and process images are code-drawn UI mockups in
  `client/public/work/`. CV: one-page PDF generated from the sample data in `client/public/cv/`.

## Project structure

- `shared/brand.config.ts` — every brand and business value; `shared/slots.ts` — call slot maths; `shared/types.ts`.
- `drizzle/schema.ts` + migrations — tables above.
- `server/db.ts` — queries; `server/seed.ts` — sample data; `server/bootstrap.ts` — migrate + seed on start;
  `server/routers.ts` — tRPC procedures.
- `client/src/pages/` — `Home`, `ProjectDetail` (`/work/:slug`), `CallStatus` (`/call/:token`), `Admin` (`/admin`).
- `client/src/components/` — `SiteNav`, `HeroEditor`, `ProjectCard`, `ProjectFilters`, `CvCard`, `CallBooking`,
  `SlotPicker`, `Footer`, admin pieces under `components/admin/`.

## Design

Reuse the approved cover: code-editor style developer portfolio.

- **Design Movement**: Developer-tool glassmorphism — a code editor rendered as frosted dark-green glass on a forest
  gradient, lit by syntax-highlight colors.
- **Core Principles**: proof before claims (numbers move, not adjectives); one focal panel per screen; calm, dense,
  readable; every interactive element looks pressable (thick glass edge, bottom lip).
- **Color Philosophy**: forest green #0C3B2E→#0F5A43 is quiet and trustworthy; cyan #35E0D0 marks "after / good /
  selected", amber #FFB547 marks the main action (Download CV, Request call), magenta #FF4FA3 marks "before" and
  code accents. Light text #EFFFF8.
- **Layout Paradigm**: asymmetric split — large portrait anchored left, headline and editor panel on the right;
  sections below alternate a wide glass panel with an offset text column rather than centered grids.
- **Signature Elements**: frosted editor panel with tab row and colored code bars; before→after metric with a
  shrinking/growing load bar; DM Mono stack tags colored cyan/amber/magenta.
- **Interaction Philosophy**: selection states explain themselves — tabs select a project and re-run its metric,
  filters show counts, buttons change their label (Download CV → Downloaded ✓, Request call → Requesting…), the call
  page shows live status.
- **Animation**: portrait and headline rise in (1s expo-out), panel enters 0.9s later, metric counts down in steps
  with the bar shrinking, button flips state, then everything stays still. Respect reduced motion.
- **Typography System**: Inter 800 for headlines (tight -0.05em tracking), Inter 400–600 for body (18px+ desktop,
  16px+ mobile), DM Mono 500 for tabs, tags, metrics and data.
- **Brand Essence**: a recruiter-first portfolio for engineers who can prove speed with numbers — precise, warm, fast.
- **Brand Voice**: short, first person, numbers first. "I cut checkout load time from 2.4s to 0.6s." / "Pick a time —
  15 minutes is enough."
- **Wordmark & Logo**: "Priya Nair" set in Inter ExtraBold converted to outlines; mark = a glass tile with a bold "P"
  and a cyan cursor block.
- **Signature Brand Color**: syntax cyan #35E0D0 on forest green.
