import type { MetadataRoute } from "next";
import { allPostParams, languagesOf, posts } from "@/lib/blog";
import { DOCS } from "@/lib/legal";
import { alternates, LOCALES, path, SITE_URL } from "@/lib/i18n";

export const dynamic = "force-static";

const abs = (p: string) => `${SITE_URL}${p}`;

function withAlternates(languages: Record<string, string>) {
  return Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, abs(v)]));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [];
  for (const l of LOCALES) {
    pages.push({ url: abs(path(l)), changeFrequency: "weekly", priority: 1, alternates: { languages: withAlternates(alternates("/")) } });
    const latest = posts(l)[0]?.date;
    pages.push({
      url: abs(path(l, "/blog/")),
      ...(latest ? { lastModified: latest } : {}),
      changeFrequency: "weekly",
      priority: 0.6,
      alternates: { languages: withAlternates(alternates("/blog/")) },
    });
  }
  for (const doc of DOCS) {
    const rest = `/${doc}/`;
    for (const l of LOCALES) {
      pages.push({ url: abs(path(l, rest)), changeFrequency: "yearly", priority: 0.3, alternates: { languages: withAlternates(alternates(rest)) } });
    }
  }
  for (const { lang, slug } of allPostParams()) {
    const rest = `/blog/${slug}/`;
    const date = posts(lang).find((p) => p.slug === slug)?.date;
    pages.push({
      url: abs(path(lang, rest)),
      ...(date ? { lastModified: date } : {}),
      priority: 0.5,
      alternates: { languages: withAlternates(alternates(rest, languagesOf(slug))) },
    });
  }
  return pages;
}
