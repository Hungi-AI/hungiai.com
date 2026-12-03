// Takes Next's client runtime out of the exported pages (out/**/*.html). The site has no React state, and the
// taste-skill kit's scripts change the DOM (the phone menu, the moment's stage), which hydration would undo.
// Removes: <script src="/_next/..."> tags, inline scripts that feed the RSC payload (self.__next_f), and
// preload/modulepreload links to /_next/ scripts. Stylesheets and fonts under /_next/ stay.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;

function* html(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* html(p);
    else if (name.endsWith(".html")) yield p;
  }
}

let files = 0;
let removed = 0;
for (const file of html(OUT)) {
  const before = readFileSync(file, "utf8");
  let n = 0;
  const after = before
    .replace(/<script\b[^>]*\bsrc="\/_next\/[^"]*"[^>]*>\s*<\/script>/g, () => (n++, ""))
    .replace(/<script\b[^>]*>(?:(?!<\/script>)[\s\S])*?(?:self\.__next_f|__next_s|requestAnimationFrame\(function\(\)\{\$RT)(?:(?!<\/script>)[\s\S])*<\/script>/g, () => (n++, ""))
    .replace(/<link\b[^>]*\brel="(?:preload|modulepreload)"[^>]*\bas="script"[^>]*\bhref="\/_next\/[^"]*"[^>]*\/?>/g, () => (n++, ""))
    .replace(/<link\b[^>]*\bhref="\/_next\/[^"]*\.js"[^>]*\/?>/g, () => (n++, ""));
  if (after.includes("/_next/static/chunks/") && /<script[^>]+_next\/static\/chunks/.test(after)) {
    throw new Error(`strip-next-js: a /_next/ script is left in ${file}`);
  }
  if (n) writeFileSync(file, after);
  files++;
  removed += n;
}
console.log(`strip-next-js: ${files} pages, ${removed} tags removed`);
