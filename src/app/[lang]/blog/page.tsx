import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import type { Locale } from "@/i18n/types";
import { posts } from "@/lib/blog";
import { alternates, dict, isLocale, path } from "@/lib/i18n";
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
      <main id="main" className="blog">
        <div className="wrap blog__head">
          <h1>{t.blog.title}</h1>
          <p className="lead">{t.blog.lead}</p>
        </div>
        <div className="wrap">
          {list.length === 0 ? (
            <p className="note">{t.blog.empty}</p>
          ) : (
            <ul className="posts">
              {list.map((p) => (
                <li key={p.slug} className="post-card">
                  <a href={path(locale, `/blog/${p.slug}/`)}>
                    {p.cover ? <img src={p.cover} alt="" width={1536} height={1024} loading="lazy" decoding="async" /> : null}
                    <span className="post-card__body">
                      <time dateTime={p.date}>{formatDate(p.date, t.htmlLang)}</time>
                      <span className="post-card__title">{p.title}</span>
                      <span className="post-card__desc">{p.description}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
