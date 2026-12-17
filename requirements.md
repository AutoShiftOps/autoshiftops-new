# Requirements

## Goal

A personal developer portfolio for Sudhakar Sajja, remixed from Manus Marketplace template `NaGuud2Bjj7UX7aomxnS9Z`, using content, branding and links from his existing site https://autoshiftops.com. The site must keep the template's structure and design language while looking like the AutoShiftOps brand.

## Owner requirements (from the request)

| # | Requirement | Status |
| --- | --- | --- |
| 1 | Use the Marketplace template as the visual and structural base. | Done |
| 2 | Retransform the content of autoshiftops.com into the template (profile, projects, blog links, CV, certifications, contacts). | Done |
| 3 | Replace the template's fictional woman portrait with the user's own photo, keeping the template's framed-portrait style. | Done (terminal-window frame) |
| 4 | Push the code so it can be deployed. | Done on `AutoShiftOps/autoshiftops-new` |
| 5 | Deploy the portfolio as a static GitHub Pages site without changing its core theme or public content. | Done |
| 6 | Place the CV download in its own clearly labeled section; do not repeat CV links in the hero, About section, project cards, or project-detail actions. Use the existing logo where it complements the dedicated CV section. | Done |
| 7 | Show a concise, accurate summary of the resume directly above the download button. | Done |
| 8 | Make the AutoShiftOps logo visibly recognizable in the site header, in addition to the dedicated Resume panel. | Done |
| 9 | Reduce the oversized desktop typography and long scroll with a more compact, fluid scale and section spacing while preserving the established theme. | Done |
| 10 | Keep the hero project tags and live-action button from overlapping at normal desktop/laptop widths. | Done |
| 11 | Show the five verified credentials immediately after the hero/status note, before projects, with comparable badge sizing and compact cards. | Done |
| 12 | Serve all 68 original AutoShiftOps Markdown posts on the first-party blog, preserve dated article URLs, paginate 12 posts per page, filter by topic, and provide a visible return-to-archive link on articles. | Done |
| 13 | Retain the bottom contact links to DEV.to, Medium, DZone, and Substack as additional article-discovery paths. | Done |
| 14 | Monitor the live site’s first-party and outbound links weekly, after successful deployments, and on manual request. | Done |

## Product behavior

The Pages site is a static one-page portfolio (plus project detail routes) with: hero (portrait + terminal editor), availability status bar, five credentials directly after the hero/status note, projects (filter by type, detail page with background, what-it-does list, stack, live/repo links), writing, about (bio, skills, experience), and a dedicated Resume section with a branded PDF card, concise professional summary, and download button, followed by email/social contact. Curated project cards are compiled from the portfolio seed data; they are not discovered live from GitHub. The first-party blog is generated from all 68 original Markdown posts, preserves their dated URLs, paginates 12 posts per page, and supports topic filters including AI and machine learning across the full archive. Article pages provide a visible return-to-archive link. GitHub Actions checks live first-party and outbound links weekly, after successful deployments, and on demand. The contact section retains the existing DEV.to, Medium, DZone, and Substack links.

The static Pages version does not include the database-backed call booking flow, visitor call-status pages, or owner `/admin` editor. Contact for a call uses email; content changes are made in source and deployed with an update to `main`.

## Constraints

- No phone or WhatsApp contact (not published by the owner).
- The template's fictional sample data (Priya Nair) must never appear in the site.
- Results/before-after metrics are optional per project.
- The CV default is the owner's real resume (`client/public/cv/sudhakar-sajja-resume.pdf`).
- Time zone America/Toronto; call slots weekdays 10:00–16:30 in Toronto time.
- GitHub Pages is static-only; the existing full-stack source files may remain in the repo but are not run by the Pages deployment.
