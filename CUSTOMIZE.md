# Customize this site

This site is the personal portfolio of Sudhakar Sajja (Application Architect, AI-powered DevOps). The template's job-hunting sample data ("Priya Nair") has been replaced with real AutoShiftOps content. Everything below tells you where each piece lives.

## 1. Where content lives

| What | File | Field |
| --- | --- | --- |
| Name, role, city, availability labels | `shared/brand.config.ts` | `name`, `role`, `city`, `statusLabels` |
| Hero headline, editor tabs, stack list | `shared/brand.config.ts` | `hero` |
| About text (bio paragraphs) | `shared/brand.config.ts` | `about` |
| Skills and work history | `shared/brand.config.ts` | `skills`, `experience` |
| Certifications (badge, issuer, verify link) | `shared/brand.config.ts` | `credentials` |
| Blog / writing links | `shared/brand.config.ts` | `writing` |
| Project types for the filter | `shared/brand.config.ts` | `projectTypes` (`live`, `open`, `lab`) |
| Projects (text, stack, links, covers, order) | `/admin` → Projects | database; defaults in `server/seed.ts` |
| CV PDF | `/admin` → Status & CV → Upload a new PDF | database + storage; default file `client/public/cv/sudhakar-sajja-resume.pdf` |
| Email and social links | `shared/brand.config.ts` | `contact.*`, `social` |
| Default video-call link | `shared/brand.config.ts` | `contact.meetingLink` (empty until set) |
| Bookable days and times | `shared/brand.config.ts` | `calls.weekdays`, `calls.times`, `calls.daysAhead`, `calls.minNoticeHours` |
| Time zone, locale | `shared/brand.config.ts` | `timeZone` (`America/Toronto`), `locale` (`en-CA`) |
| Colors | `shared/brand.config.ts` | `theme.*` |
| Fonts | `shared/brand.config.ts` | `fonts.*` |
| Browser tab title, meta description | `shared/brand.config.ts` | `seo.title`, `seo.description` |
| Logo, mark, favicons | `client/public/brand/` | `mark.svg`, PNG icons |
| Dashboard logo | `app.config.ts` | `logoUrl` → `assets/images/icon.png` |
| Portrait and project covers | `client/public/images/`, `client/public/work/` | see section 2 |

## 2. Images

The hero portrait is `client/public/images/sajja-portrait.webp`. It is shown inside the template's terminal-window frame (892×1600). To change it, replace the file with a portrait of similar proportions (about 9:16). The crop is set in `client/src/site.css` under `.hero-portrait .frame img` (`object-position`).

Project covers are terminal-style images in `client/public/work/<slug>-cover.webp`. They can also be replaced per project from `/admin` → Projects → Cover image.

Certification badges are in `client/public/certs/`. They are listed in `brand.credentials` with their verification URLs.

## 3. Change colors and fonts

Colors live in `brand.theme`: `bgFrom`, `bgMid`, `bgTo` (background gradient), `glass` (panel tint), `ink` / `inkMuted` (text), and the accent trio `cyan` (signal green `#4FD1A5`), `amber` (blue `#4F8DFD`) and `magenta` (violet `#B392F0`). The names come from the template; on this site "cyan" is the AutoShiftOps signal green. They become CSS variables at build time, so every page follows them.

Fonts live in `brand.fonts`. `googleFontsHref` must load the same families.

## 4. Business info

Contact links come from `brand.contact` (email, LinkedIn, GitHub, YouTube, dev.to, Medium, DZone, Substack). There is no phone or WhatsApp link on this site; `contact.meetingLink` stays empty until a default call link is set.

Call booking: visitors pick a day and a 15-minute slot from `brand.calls` in Toronto time; they see the slot in their own time zone. Requests are stored, the owner is notified, and the visitor gets a private `/call/:token` page to change or cancel.

The default CV is `client/public/cv/sudhakar-sajja-resume.pdf` (2 pages). In `/admin` → Status & CV you can upload a new PDF and later switch back to the default.

## 5. Projects

Seven projects are seeded: QueryTuner, SPXray, firstsignal, QuizOps, Tekharyn, alertdecider and AuditHub (in progress). Each has a summary, "Why it exists" background, "What it does" list, stack, live link and/or repo link. The template's before/after "Results" numbers are optional: the result boxes only appear when you add results in `/admin` → Projects.

## 6. Admin

Open `/admin` (owner account only) to edit the profile status, add/edit/reorder projects, manage calls and upload a new CV.

## 7. Owner dashboard and login

`/admin` uses Manus login. Only the project owner gets in: the user whose Manus account owns this project is given the `admin` role when they sign in. Other people who sign in see "Owner only".

Each new call request sends a Manus notification to the owner.

## 8. Publishing

Publishing is done from the Manus project panel (Publish). Custom domains are configured in the Manus project settings, for example autoshiftops.com.

## 9. File map

```
shared/brand.config.ts          all brand and business settings
shared/slots.ts                 call slot and time-zone maths
server/seed.ts                  profile, projects (SEED_VERSION 2)
server/bootstrap.ts             migrations + upgrade from template v1 sample data
server/routers.ts               API: public pages, call booking, owner dashboard
drizzle/schema.ts               tables: users, profile, projects, calls, call_events, site_meta
client/src/pages/               Home, ProjectDetail, CallStatus, Admin
client/src/components/          Hero, Projects, CallBooking, Sections, site, admin/*
client/src/index.css, site.css  styles (ink/signal terminal theme)
client/public/brand/            mark.svg, favicons
client/public/images/           sajja-portrait.webp
client/public/work/             project covers
client/public/certs/            certification badges
client/public/cv/               default resume PDF
app.config.ts                   logo shown in the Manus dashboard
```
