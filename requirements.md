# Requirements

## Goal

A personal developer portfolio for Sudhakar Sajja, remixed from Manus Marketplace template `NaGuud2Bjj7UX7aomxnS9Z`, using content, branding and links from his existing site https://autoshiftops.com. The site must keep the template's structure and design language while looking like the AutoShiftOps brand.

## Owner requirements (from the request)

| # | Requirement | Status |
| --- | --- | --- |
| 1 | Use the Marketplace template as the base (layout, pages, admin, call booking). | Done |
| 2 | Retransform the content of autoshiftops.com into the template (profile, projects, blog links, CV, certifications, contacts). | Done |
| 3 | Replace the template's fictional woman portrait with the user's own photo, keeping the template's framed-portrait style. | Done (terminal-window frame) |
| 4 | Push the code so it can be deployed. | Checkpoint on `origin/main` + Publish |

## Product behavior

The site is a one-page portfolio (plus detail pages) with: hero (portrait + terminal editor), availability status bar, projects (filter by type, detail page with background, what-it-does list, stack, live/repo links), credentials (5 verified certifications), writing (latest blog posts linking to autoshiftops.com/blog), about (bio, skills, CV card), contact (email + social rows) and a 15-minute call booking form backed by the database.

## Constraints

- No phone or WhatsApp contact (not published by the owner).
- The template's fictional sample data (Priya Nair) must never appear in the site.
- Results/before-after metrics are optional per project.
- The CV default is the owner's real resume (`client/public/cv/sudhakar-sajja-resume.pdf`).
- Time zone America/Toronto; call slots weekdays 10:00–16:30 in Toronto time.
