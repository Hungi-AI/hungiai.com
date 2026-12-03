import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import type { Locale } from "@/i18n/types";
import { allPostParams, languagesOf, post } from "@/lib/blog";
import { formatDate } from "@/lib/date";
import { alternates, dict, isLocale, path } from "@/lib/i18n";

/** Only posts that exist as files are built; anything else is the 404 page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return allPostParams();
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const p = post(lang, slug);
  const rest = `/blog/${slug}/`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: path(lang, rest), languages: alternates(rest, languagesOf(slug)) },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url: path(lang, rest),
      publishedTime: p.date,
      ...(p.cover ? { images: [{ url: p.cover, alt: p.coverAlt ?? "" }] } : {}),
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const t = dict(locale);
  const p = post(locale, slug);
  const rest = `/blog/${slug}/`;
  const others = languagesOf(slug).filter((l) => l !== locale);

  return (
    <>
      <Header locale={locale} rest={rest} available={languagesOf(slug)} />
      <main id="top" className="page">
        <article className="wrap post stack-5">
          <p>
            <a className="link" href={path(locale, "/blog/")}>{t.blog.back}</a>
          </p>
          <h1>{p.title}</h1>
          <p className="post__meta">
            {t.blog.published} <time dateTime={p.date}>{formatDate(p.date, t.htmlLang)}</time>
          </p>
          {p.cover ? (
            <figure className="post__figure">
              <img className="post__cover" src={p.cover} alt={p.coverAlt ?? ""} width={1536} height={1024} decoding="async" />
            </figure>
          ) : null}
          <div className="post__body" dangerouslySetInnerHTML={{ __html: p.html }} />
          {others.length > 0 ? (
            <p className="post__meta">
              {t.blog.alsoIn}{" "}
              {others.map((l, i) => (
                <span key={l}>
                  {i > 0 ? ", " : ""}
                  <a href={path(l, rest)} hrefLang={dict(l).htmlLang} lang={dict(l).htmlLang}>
                    {dict(l).languageName}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
        </article>
      </main>
      <Footer locale={locale} rest={rest} available={languagesOf(slug)} />
    </>
  );
}
