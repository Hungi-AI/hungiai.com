import type { Metadata } from "next";
import { Footer, Header } from "@/components/Site";
import type { Locale } from "@/i18n/types";
import { posts } from "@/lib/blog";
import { alternates, DEFAULT_LOCALE, dict, isLocale, path } from "@/lib/i18n";
import { formatDate } from "@/lib/date";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict(lang);
  return {
    title: t.meta.blogTitle,
    description: t.meta.blogDescription,
    alternates: { canonical: path(lang, "/blog/"), languages: alternates("/blog/") },
    openGraph: { title: t.meta.blogTitle, description: t.meta.blogDescription, url: path(lang, "/blog/") },
  };
}

export default async function BlogIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = dict(locale);
  const list = posts(locale);

  return (
    <>
      <Header locale={locale} rest="/blog/" />
      <main id="top" className="page">
        <div className="wrap page__head">
          <h1>{t.blog.title}</h1>
          <p className="lead">{t.blog.lead}</p>
        </div>
        <div className="wrap">
          {list.length === 0 ? (
            <div className="page__head">
              <p className="quiet">{t.blog.empty}</p>
              <h2>{t.blog.otherLanguages}</h2>
            </div>
          ) : null}
          <ul className="post-list measure">
            {(list.length ? list : posts(DEFAULT_LOCALE)).map((p) => (
              <li key={p.slug} lang={list.length ? undefined : dict(DEFAULT_LOCALE).htmlLang}>
                <a href={path(list.length ? locale : DEFAULT_LOCALE, `/blog/${p.slug}/`)}>
                  {p.cover ? <img src={p.cover} alt="" width={1536} height={1024} loading="lazy" decoding="async" /> : null}
                  <span>
                    <time className="post__meta" dateTime={p.date}>{formatDate(p.date, list.length ? t.htmlLang : dict(DEFAULT_LOCALE).htmlLang)}</time>
                    <h2>{p.title}</h2>
                    <p>{p.description}</p>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer locale={locale} rest="/blog/" />
    </>
  );
}
