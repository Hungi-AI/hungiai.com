import { Footer, Header } from "@/components/Site";
import type { Locale } from "@/i18n/types";
import { dict } from "@/lib/i18n";
import { body, type Doc, entry, textLang } from "@/lib/legal";

/** One legal or support page: the site's own header and footer around the copied text. */
export function LegalPage({ doc, locale }: { doc: Doc; locale: Locale }) {
  const e = entry(doc, locale);
  const lang = textLang(doc, locale);
  const english = lang === "en" && locale !== "en";
  // English text inside a page of another language: the article says so with lang="en", the chrome keeps its language.
  const article = english ? { lang: "en" } : {};
  const h1 = english ? entry(doc, "en").title : e.title;
  const stamp = english ? entry(doc, "en").stamp : e.stamp;
  return (
    <>
      <Header locale={locale} rest={`/${doc}/`} />
      <main id="top" className="page">
        <article className="wrap" {...article}>
          <div className="post">
          {english ? <p className="post__meta" lang={dict(locale).htmlLang}>{dict(locale).englishNote}</p> : null}
          <h1>{h1}</h1>
          {stamp ? <p className="post__meta">{stamp}</p> : null}
          <div className="post__body" dangerouslySetInnerHTML={{ __html: body(doc, locale) }} />
          </div>
        </article>
      </main>
      <Footer locale={locale} rest={`/${doc}/`} />
    </>
  );
}
