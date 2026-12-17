import fs from "node:fs";
import path from "node:path";

const postsDir = path.resolve("blog-source/_posts");
const outputFile = path.resolve("client/src/data/blogPosts.generated.json");
const files = fs.readdirSync(postsDir).filter(name => name.endsWith(".md"));
const unquote = value => {
  const trimmed = value.trim();
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) return trimmed.slice(1, -1);
  return trimmed;
};
const posts = files.map(file => {
  const source = fs.readFileSync(path.join(postsDir, file), "utf8");
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing YAML front matter: ${file}`);
  const [frontMatter, body] = match.slice(1);
  const field = name => frontMatter.match(new RegExp(`^${name}:\\s*(.*)$`, "m"))?.[1]?.trim() ?? "";
  const listField = name => {
    const value = field(name);
    const list = value.match(/^\[([^\]]*)\]$/)?.[1];
    return (list ?? value).split(",").map(item => unquote(item)).filter(Boolean);
  };
  const dateValue = unquote(field("date")) || file.slice(0, 10);
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid date in ${file}: ${dateValue}`);
  const title = unquote(field("title")) || file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
  let summary = unquote(field("description") || field("excerpt"));
  if (!summary || summary === ">-" || summary === ">") {
    summary = body.split(/\n\s*\n/).map(part => part.trim()).find(part => part && !part.startsWith("#") && !part.startsWith("---") && !part.startsWith("![")) ?? "";
  }
  summary = summary.replace(/[`*_>#]/g, "").replace(/\s+/g, " ").trim().slice(0, 220);
  const categories = listField("categories");
  const tags = listField("tags");
  const slug = file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
  const permalinkSlug = encodeURIComponent(slug.replace(/\s+/g, "-"));
  return {
    title,
    date: date.toISOString(),
    dateLabel: new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date),
    category: categories.slice(0, 2).join(" / ") || "AutoShiftOps",
    categories,
    tags,
    summary,
    href: `/blog/${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(2, "0")}/${String(date.getUTCDate()).padStart(2, "0")}/${permalinkSlug}/`,
  };
}).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

if (posts.length !== 68) throw new Error(`Expected 68 migrated posts, found ${posts.length}`);
fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify(posts, null, 2)}\n`);
console.log(`Generated archive index for ${posts.length} migrated Markdown posts.`);
