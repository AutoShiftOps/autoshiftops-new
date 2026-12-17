import fs from "node:fs";

const siteRoot = new URL(process.env.SITE_URL || "https://autoshiftops.com");
const firstPartyHosts = new Set([siteRoot.hostname, siteRoot.hostname.startsWith("www.") ? siteRoot.hostname.slice(4) : `www.${siteRoot.hostname}`]);
const concurrency = 6;
const timeoutMs = 15_000;
const maxUrls = 2_500;
const pending = [new URL("/", siteRoot).href, new URL("/blog/", siteRoot).href];
const queued = new Set(pending);
const checked = new Map();

function isFirstParty(url) {
  return firstPartyHosts.has(url.hostname);
}

function normalizeTarget(raw, pageUrl) {
  const value = raw.trim();
  if (!value || value.startsWith("#")) return null;
  try {
    const url = new URL(value, pageUrl);
    if (!new Set(["http:", "https:"]).has(url.protocol)) return null;
    if (url.username || url.password) return null;
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

function linksFromHtml(html, pageUrl) {
  const links = [];
  const tags = /<(a|area|link|img|script|iframe|source|video|audio|form)\b([^>]*)>/gi;
  for (const tag of html.matchAll(tags)) {
    const tagName = tag[1].toLowerCase();
    const attributes = tag[2];
    const rel = attributes.match(/\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+))/i);
    const relValue = (rel?.[1] ?? rel?.[2] ?? rel?.[3] ?? "").toLowerCase().split(/\s+/);
    if (tagName === "link" && (relValue.includes("preconnect") || relValue.includes("dns-prefetch"))) continue;
    const attrs = /\b(?:href|src|action|poster)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'`=<>]+))/gi;
    for (const match of attributes.matchAll(attrs)) {
      const target = normalizeTarget(match[1] ?? match[2] ?? match[3] ?? "", pageUrl);
      if (target) links.push(target);
    }
  }
  return links;
}

async function inspect(target) {
  const url = new URL(target);
  const firstParty = isFirstParty(url);
  const record = { url: target, firstParty, status: 0, finalUrl: target, contentType: "", error: "" };
  try {
    const response = await fetch(target, {
      method: "GET",
      redirect: "follow",
      headers: {
        "user-agent": "AutoShiftOps-Link-Monitor/1.0 (+https://autoshiftops.com)",
        accept: "text/html,application/xhtml+xml,image/avif,image/webp,image/apng,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(timeoutMs),
    });
    record.status = response.status;
    record.finalUrl = response.url;
    record.contentType = response.headers.get("content-type") ?? "";

    if (firstParty && response.ok && record.contentType.includes("text/html")) {
      const html = await response.text();
      for (const link of linksFromHtml(html, response.url)) {
        if (!queued.has(link) && !checked.has(link) && queued.size < maxUrls) {
          queued.add(link);
          pending.push(link);
        }
      }
    } else {
      await response.body?.cancel();
    }
  } catch (error) {
    record.error = error instanceof Error ? error.message : String(error);
  }
  checked.set(target, record);
}

while (pending.length && checked.size < maxUrls) {
  const batch = pending.splice(0, concurrency);
  await Promise.all(batch.map(inspect));
}

const results = [...checked.values()];
const failures = results.filter(({ status, error, firstParty }) => error || status >= 400 && (firstParty || ![401, 403, 429].includes(status)));
const warnings = results.filter(({ status, error, firstParty }) => !error && !firstParty && [401, 403, 429].includes(status));
const firstPartyFailures = failures.filter(result => result.firstParty);
const externalFailures = failures.filter(result => !result.firstParty);
const unresolved = pending.length > 0;
const report = {
  checkedAt: new Date().toISOString(),
  siteRoot: siteRoot.origin,
  checkedCount: results.length,
  firstPartyCount: results.filter(result => result.firstParty).length,
  externalCount: results.filter(result => !result.firstParty).length,
  failureCount: failures.length,
  warningCount: warnings.length,
  unresolvedQueueCount: pending.length,
  failures,
  warnings,
};
fs.writeFileSync("link-monitor-report.json", `${JSON.stringify(report, null, 2)}\n`);

const formatRows = items => items.slice(0, 100).map(item => `| ${item.status || "ERR"} | ${item.firstParty ? "First-party" : "External"} | ${item.url} | ${item.error || ""} |`).join("\n");
let summary = `## AutoShiftOps link monitor\n\n- Checked **${report.checkedCount}** URLs (${report.firstPartyCount} first-party, ${report.externalCount} external).\n- Broken/unreachable links: **${report.failureCount}**.\n- External endpoints returning 401, 403, or 429 (reported but not failed): **${report.warningCount}**.\n- Checked at: ${report.checkedAt}.\n`;
if (failures.length) summary += `\n### Failures\n\n| HTTP | Scope | URL | Error |\n| --- | --- | --- | --- |\n${formatRows(failures)}\n`;
if (warnings.length) summary += `\n### External access warnings\n\n| HTTP | Scope | URL | Error |\n| --- | --- | --- | --- |\n${formatRows(warnings)}\n`;
if (unresolved) summary += `\nThe crawl reached the ${maxUrls}-URL safety limit and left ${pending.length} queued targets unchecked.\n`;
const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) fs.appendFileSync(summaryPath, `${summary}\n`);
console.log(summary);
if (failures.length || unresolved) process.exitCode = 1;
