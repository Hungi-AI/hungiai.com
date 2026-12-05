// After `next build`: every page the site promises exists in out/, and every local link, image and srcset
// entry in the built HTML points at a file that exists. Exits 1 with the list of problems.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const LOCALES = ["en", "vi", "ko", "th", "id", "ja", "zh"];
const problems = [];

const must = ["index.html", "404.html", "sitemap.xml", "robots.txt", "CNAME", "app-ads.txt", ...LOCALES.flatMap((l) => [`${l}/index.html`, `${l}/blog/index.html`, ...["terms", "privacy", "delete-account", "support"].map((d) => `${l}/${d}/index.html`)])];
for (const f of must) if (!existsSync(join(OUT, f))) problems.push(`missing ${f}`);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function target(url) {
  const clean = decodeURI(url.split("#")[0].split("?")[0]);
  if (!clean) return null;
  const p = join(OUT, clean);
  if (clean.endsWith("/")) return join(p, "index.html");
  return p;
}

for (const file of walk(OUT).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8");
  const urls = [];
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) urls.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/gi)) for (const part of m[1].split(",")) urls.push(part.trim().split(/\s+/)[0]);
  for (const u of urls) {
    if (!u.startsWith("/") || u.startsWith("//")) continue;
    const t = target(u.replaceAll("&amp;", "&"));
    if (t && !existsSync(t)) problems.push(`${file}: broken ${u}`);
  }
  // A fact still missing from src/lib/site.ts (the founder) blocks a deploy; ALLOW_PLACEHOLDER=1 lets a local preview build.
  if (html.includes("data-placeholder=") && process.env.ALLOW_PLACEHOLDER !== "1") problems.push(`${file}: placeholder left (fill src/lib/site.ts)`);
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (!lang) problems.push(`${file}: no <html lang>`);
}

if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}
console.log(`out/ ok: ${walk(OUT).length} files, every local link and image resolves`);
