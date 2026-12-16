# Plan — Sajja portfolio

Remix of Marketplace template NaGuud2Bjj7UX7aomxnS9Z (React 19 + Vite + tRPC + Drizzle/MySQL) with content from autoshiftops.com.

1. Replace template sample content (Priya Nair) with Sudhakar Sajja's real profile, links, certifications, writing and 7 projects (`shared/brand.config.ts`, `server/seed.ts`).
2. Re-theme to the AutoShiftOps terminal palette (ink / signal green / blue) with Space Grotesk, Inter, JetBrains Mono (`theme`, `fonts`, `index.css`, `site.css`).
3. Hero: owner's photo in the template's framed portrait slot, restyled as a terminal window.
4. Drop job-hunting-only features that do not apply (phone, WhatsApp, before/after metrics required); keep call booking as a general "get in touch" call.
5. Owner edits everything else from `/admin`.

See `requirements.md` and `architecture.md`.
