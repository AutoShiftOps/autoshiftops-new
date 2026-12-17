import fs from "node:fs";
import path from "node:path";
import { brand, projectTypeLabel } from "../shared/brand.config";
import { seedProjects } from "../server/seed";

const outputDir = path.resolve("dist/public");
const indexPath = path.join(outputDir, "index.html");
const siteOrigin = new URL(brand.seo.canonicalUrl).origin;

if (!fs.existsSync(indexPath)) throw new Error(`Missing built Vite entry: ${indexPath}`);
if (!fs.existsSync(path.join(outputDir, "blog", "index.html"))) {
  throw new Error("The Jekyll blog must be copied to dist/public/blog before static SEO generation.");
}

const template = fs.readFileSync(indexPath, "utf8");
const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
const absoluteUrl = (route: string) => new URL(route, `${siteOrigin}/`).toString();

function upsertMeta(html: string, selector: "name" | "property", key: string, content: string) {
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${selector}=[\"']${key}[\"'])[^>]*>`, "i");
  const tag = `<meta ${selector}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function removeMeta(html: string, selector: "name" | "property", key: string) {
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${selector}=[\"']${key}[\"'])[^>]*>\\s*`, "i");
  return html.replace(pattern, "");
}

function setCanonical(html: string, canonical: string | null) {
  const pattern = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>\s*/i;
  if (!canonical) return html.replace(pattern, "");
  const tag = `<link rel="canonical" href="${escapeHtml(canonical)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function setRootContent(html: string, content: string) {
  const root = /<div id="root">[\s\S]*?<\/div>/i;
  if (!root.test(html)) throw new Error("The built HTML does not contain the expected React root.");
  return html.replace(root, `<div id="root">${content}</div>`);
}

type PageHead = {
  title: string;
  description: string;
  canonical: string | null;
  image: string;
  imageAlt: string;
  type?: "website" | "article";
  noindex?: boolean;
};

function applyPageHead(source: string, page: PageHead) {
  let html = source.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);
  html = upsertMeta(html, "name", "description", page.description);
  html = setCanonical(html, page.canonical);
  html = upsertMeta(html, "property", "og:type", page.type ?? "website");
  html = page.canonical ? upsertMeta(html, "property", "og:url", page.canonical) : removeMeta(html, "property", "og:url");
  html = upsertMeta(html, "property", "og:title", page.title);
  html = upsertMeta(html, "property", "og:description", page.description);
  html = upsertMeta(html, "property", "og:site_name", brand.seo.siteName);
  html = upsertMeta(html, "property", "og:image", page.image);
  html = upsertMeta(html, "property", "og:image:alt", page.imageAlt);
  html = upsertMeta(html, "name", "twitter:card", page.image.toLowerCase().endsWith(".webp") ? "summary_large_image" : "summary");
  html = upsertMeta(html, "name", "twitter:title", page.title);
  html = upsertMeta(html, "name", "twitter:description", page.description);
  html = upsertMeta(html, "name", "twitter:image", page.image);
  html = upsertMeta(html, "name", "twitter:image:alt", page.imageAlt);
  if (page.image.toLowerCase().endsWith(".webp")) {
    html = upsertMeta(html, "property", "og:image:type", "image/webp");
    html = removeMeta(removeMeta(html, "property", "og:image:width"), "property", "og:image:height");
  } else {
    html = upsertMeta(html, "property", "og:image:type", "image/png");
    html = upsertMeta(html, "property", "og:image:width", "512");
    html = upsertMeta(html, "property", "og:image:height", "512");
  }
  html = page.noindex ? upsertMeta(html, "name", "robots", "noindex, nofollow") : removeMeta(html, "name", "robots");
  return html;
}

function homepageFallback() {
  const headline = `${brand.hero.lineOne.before}${brand.hero.lineOne.accent}${brand.hero.lineOne.after} ${brand.hero.lineTwo}`;
  const projects = seedProjects.filter(project => project.visible);
  return `<div class="forest grain min-h-screen overflow-x-clip"><header class="container-x flex items-center justify-between py-6"><a class="wordmark-lockup" href="/" aria-label="AutoShiftOps home">autoshiftops<span class="accent">▮</span></a><nav class="flex gap-5"><a href="/#projects">Projects</a><a href="/blog/">Writing</a><a href="/#call">Contact</a></nav></header><main class="container-x py-12 md:py-20"><p class="eyebrow">${escapeHtml(brand.role)} · ${escapeHtml(brand.city)}</p><h1 class="display mt-4 max-w-4xl text-4xl md:text-6xl">${escapeHtml(headline)}</h1><p class="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)]">${escapeHtml(brand.tagline)} ${escapeHtml(brand.about.paragraphs[0])}</p><section class="mt-14" aria-labelledby="static-projects-title"><h2 id="static-projects-title" class="section-title">Selected projects</h2><ul class="mt-6 grid gap-4 md:grid-cols-2">${projects.map(project => `<li class="glass-soft rounded-2xl p-6"><h3 class="text-xl font-bold"><a href="/work/${escapeHtml(project.slug)}/">${escapeHtml(project.title)}</a></h3><p class="mt-3 leading-relaxed text-[var(--ink-soft)]">${escapeHtml(project.summary)}</p><a class="mt-4 inline-block text-[var(--brand-cyan)]" href="/work/${escapeHtml(project.slug)}/">Project details →</a></li>`).join("")}</ul></section><p class="mt-10"><a class="btn btn-cyan" href="/blog/">Read AutoShiftOps articles</a></p></main></div>`;
}

function projectFallback(project: (typeof seedProjects)[number]) {
  const stack = project.stack.map(item => `<li class="tag">${escapeHtml(item)}</li>`).join("");
  const changes = project.changes.map(item => `<li class="glass-soft rounded-xl px-5 py-4">${escapeHtml(item)}</li>`).join("");
  const actions = [
    project.repoUrl ? `<a class="btn btn-quiet" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Source code</a>` : "",
    project.liveUrl ? `<a class="btn btn-quiet" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live site</a>` : "",
  ].filter(Boolean).join("");
  const background = project.background ? `<section class="mt-10"><h2 class="text-2xl font-bold">Why it exists</h2><p class="mt-3 max-w-3xl leading-relaxed text-[var(--ink-soft)]">${escapeHtml(project.background)}</p></section>` : "";
  return `<div class="forest grain min-h-screen overflow-x-clip"><header class="container-x flex items-center justify-between py-6"><a class="wordmark-lockup" href="/" aria-label="AutoShiftOps home">autoshiftops<span class="accent">▮</span></a><nav class="flex gap-5"><a href="/">Portfolio</a><a href="/blog/">Writing</a></nav></header><main class="container-x py-10 md:py-16"><a class="btn btn-quiet" href="/#projects">← All projects</a><p class="eyebrow mt-8">${escapeHtml(projectTypeLabel(project.type))} · ${escapeHtml(project.year)}</p><h1 class="display mt-4 max-w-4xl text-4xl md:text-6xl">${escapeHtml(project.title)}</h1><p class="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)]">${escapeHtml(project.summary)}</p><img class="mt-8 block aspect-[16/10] w-full max-w-5xl rounded-2xl object-cover" src="${escapeHtml(project.coverImage)}" alt="${escapeHtml(project.title)} project cover" />${background}<section class="mt-10"><h2 class="text-2xl font-bold">What it does</h2><ul class="mt-4 grid max-w-4xl gap-3">${changes}</ul></section><section class="mt-10"><h2 class="text-2xl font-bold">Technology</h2><ul class="mt-4 flex flex-wrap gap-2">${stack}</ul></section>${actions ? `<div class="mt-8 flex flex-wrap gap-3">${actions}</div>` : ""}</main></div>`;
}

function walkHtmlIndexes(directory: string): string[] {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkHtmlIndexes(entryPath);
    return entry.isFile() && entry.name === "index.html" ? [entryPath] : [];
  });
}

const homeDescription = brand.seo.description;
const homeImage = brand.seo.ogImage;
const home = applyPageHead(setRootContent(template, homepageFallback()), {
  title: brand.seo.title,
  description: homeDescription,
  canonical: brand.seo.canonicalUrl,
  image: homeImage,
  imageAlt: "AutoShiftOps brand mark",
});
fs.writeFileSync(indexPath, home);

const projects = seedProjects.filter(project => project.visible);
for (const project of projects) {
  if (!/^[a-z0-9-]+$/i.test(project.slug)) throw new Error(`Unsafe project slug: ${project.slug}`);
  const route = `/work/${project.slug}/`;
  const title = `${project.title} — ${brand.seo.siteName}`;
  const image = absoluteUrl(project.coverImage);
  const html = applyPageHead(setRootContent(template, projectFallback(project)), {
    title,
    description: project.summary,
    canonical: absoluteUrl(route),
    image,
    imageAlt: `${project.title} project preview`,
  });
  const routeDir = path.join(outputDir, "work", project.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, "index.html"), html);
}

const notFound = applyPageHead(setRootContent(template, `<div class="forest grain min-h-screen"><main class="container-x py-20 md:py-32"><p class="eyebrow">404 · NOT FOUND</p><h1 class="display mt-4 text-4xl md:text-6xl">This page could not be found.</h1><p class="mt-5 max-w-2xl leading-relaxed text-[var(--ink-soft)]">The address may have changed or the page may no longer exist.</p><p class="mt-8"><a class="btn btn-cyan" href="/">Back to AutoShiftOps</a></p></main></div>`), {
  title: `Page not found — ${brand.seo.siteName}`,
  description: "The requested AutoShiftOps page could not be found.",
  canonical: null,
  image: homeImage,
  imageAlt: "AutoShiftOps brand mark",
  noindex: true,
});
fs.writeFileSync(path.join(outputDir, "404.html"), notFound);

const legacyTarget = "/work/tekharyn/";
const legacy = applyPageHead(setRootContent(template, `<main class="container-x py-20"><h1 class="display text-4xl">Tekharyn has replaced Groundly</h1><p class="mt-4">Continue to the current project page: <a href="${legacyTarget}">Tekharyn</a>.</p></main><meta http-equiv="refresh" content="0;url=${legacyTarget}"><script>window.location.replace(${JSON.stringify(legacyTarget)});</script>`), {
  title: `Tekharyn — ${brand.seo.siteName}`,
  description: "Groundly has been renamed to Tekharyn. Continue to the current project page.",
  canonical: absoluteUrl(legacyTarget),
  image: homeImage,
  imageAlt: "AutoShiftOps brand mark",
  noindex: true,
});
const legacyDir = path.join(outputDir, "work", "groundly");
fs.mkdirSync(legacyDir, { recursive: true });
fs.writeFileSync(path.join(legacyDir, "index.html"), legacy);

const blogIndexes = walkHtmlIndexes(path.join(outputDir, "blog"));
const blogRoutes = blogIndexes.map(file => {
  const relative = path.relative(outputDir, path.dirname(file)).split(path.sep).join("/");
  return relative ? `/${relative.replace(/\/$/, "")}/` : "/";
});
const sitemapRoutes = [...new Set([
  "/",
  ...projects.map(project => `/work/${project.slug}/`),
  ...blogRoutes,
])].sort();
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map(route => `  <url><loc>${escapeHtml(absoluteUrl(route))}</loc></url>`).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(outputDir, "sitemap.xml"), xml);
fs.writeFileSync(path.join(outputDir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${absoluteUrl("/sitemap.xml")}\n`);
fs.writeFileSync(path.join(outputDir, ".nojekyll"), "");

console.log(`Generated crawlable homepage, ${projects.length} project routes, 404 page, ${blogRoutes.length} blog sitemap routes, robots.txt, and sitemap.xml.`);
