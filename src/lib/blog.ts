import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/i18n/types";
import { LOCALES } from "@/lib/i18n";

/**
 * Blog posts: content/blog/<lang>/<slug>.md, read at build time. The same slug in several folders is the same
 * post in several languages (linked by hreflang). A post may exist in only some languages.
 */
const ROOT = join(process.cwd(), "content", "blog");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type PostMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  cover?: string;
  coverAlt?: string;
};

export type Post = PostMeta & { html: string };

function text(data: Record<string, unknown>, key: string, file: string, required = true): string | undefined {
  const v = data[key];
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  if (typeof v === "string" && v.trim()) return v.trim();
  if (required) throw new Error(`${file}: front matter "${key}" is missing`);
  return undefined;
}

function read(locale: Locale, slug: string): Post {
  const file = join(ROOT, locale, `${slug}.md`);
  const { data, content } = matter(readFileSync(file, "utf8"));
  const date = text(data, "date", file)!;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
  return {
    slug,
    locale,
    title: text(data, "title", file)!,
    description: text(data, "description", file)!,
    date,
    cover: text(data, "cover", file, false),
    coverAlt: text(data, "coverAlt", file, false),
    // Posts are written by the team and committed to this repo, so their HTML is trusted.
    html: marked.parse(content, { async: false, gfm: true }),
  };
}

function slugs(locale: Locale): string[] {
  let names: string[];
  try {
    names = readdirSync(join(ROOT, locale));
  } catch {
    return [];
  }
  return names
    .filter((n) => n.endsWith(".md"))
    .map((n) => n.slice(0, -3))
    .filter((s) => {
      if (!SLUG.test(s)) throw new Error(`content/blog/${locale}/${s}.md: use lowercase letters, digits and hyphens`);
      return true;
    });
}

/** Newest first. */
export function posts(locale: Locale): PostMeta[] {
  return slugs(locale)
    .map((s) => {
      const { html: _html, ...meta } = read(locale, s);
      return meta;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function post(locale: Locale, slug: string): Post {
  return read(locale, slug);
}

/** Every language a slug exists in. */
export function languagesOf(slug: string): Locale[] {
  return LOCALES.filter((l) => slugs(l).includes(slug));
}

/** Every (lang, slug) pair, for generateStaticParams. */
export function allPostParams(): { lang: Locale; slug: string }[] {
  return LOCALES.flatMap((lang) => slugs(lang).map((slug) => ({ lang, slug })));
}
