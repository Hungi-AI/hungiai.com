import type { Locale } from "@/i18n/types";
import { APP_STORE_URL, dict, legalLinks, LOCALES, path } from "@/lib/i18n";

/**
 * The page's chrome in the taste-skill kit's markup (starter.html, sections-library.md): the dealt nav-centre bar,
 * the dealt close-word and footer-dark in one footer.closing. Links go to the home page's sections, so the same
 * bar works on the blog.
 */

/** The four skill colours of the app, in lesson order: say, hear, read, write (app/src/skills.ts). */
export const SKILL_COLOURS = ["var(--say)", "var(--hear)", "var(--read)", "var(--write)"] as const;

/** The drawn arrow the dealt "arrow" buttons carry on the main action. */
export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

/** The main action: the App Store page, word for word the same in the nav, the hero and the close. */
export function Download({ locale, className = "btn btn--primary" }: { locale: Locale; className?: string }) {
  return (
    <a className={className} href={APP_STORE_URL} rel="noopener">
      {dict(locale).nav.download}
      <Arrow />
    </a>
  );
}

function Logo({ locale }: { locale: Locale }) {
  return (
    <a className="nav__logo" href={path(locale)}>
      <img className="logo-icon" src="/images/icon.png" alt="" width={32} height={32} />
      Hungi
    </a>
  );
}

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * `rest` is the path after the language ("/", "/blog/", ...); `available` limits the language links to languages
 * where that page exists (a blog post may not exist in every language).
 */
export function Header({ locale, rest, available = LOCALES }: { locale: Locale; rest: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  const home = path(locale);
  const onBlog = rest.startsWith("/blog/");
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          {t.nav.skip}
        </a>
        <Logo locale={locale} />
        <nav className="nav__links" aria-label="Hungi">
          <div className="nav__item">
            <a className="nav__link" href={`${home}#lesson`}>
              {t.nav.lesson}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={`${home}#courses`}>
              {t.nav.courses}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={`${home}#plus`}>
              {t.nav.plus}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={`${home}#faq`}>
              {t.nav.faq}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={path(locale, "/blog/")} aria-current={onBlog ? "page" : undefined}>
              {t.nav.blog}
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#languages" lang={t.htmlLang}>
              {t.languageName}
              <Chev />
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">{t.nav.language}</p>
                  {LOCALES.map((l) => {
                    const d = dict(l);
                    return (
                      <a key={l} href={available.includes(l) ? path(l, rest) : path(l)} hrefLang={d.htmlLang} lang={d.htmlLang} aria-current={l === locale ? "true" : undefined}>
                        {d.languageName}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="nav__actions">
          <Download locale={locale} />
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.nav.menu}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

/** footer.closing: row 1 the dealt close (close-word), row 2 the links and the legal row (footer-dark). */
export function Footer({ locale, rest = "/", available = LOCALES }: { locale: Locale; rest?: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  const legal = legalLinks(locale);
  const home = path(locale);
  return (
    <footer className="footer closing footer--dark ground-inverse g2m" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">{t.close.title}</h2>
              <p className="t-lead">{t.close.line}</p>
            </div>
            <Download locale={locale} />
          </div>
          <p className="close__word" aria-hidden="true">
            Hungi
          </p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo locale={locale} />
              <p className="footer__lede">{t.footer.tagline}</p>
            </div>
            <div className="span-2 start-7 footer__col footer__col--product">
              <h3>{t.footer.product}</h3>
              <ul>
                <li><a href={`${home}#lesson`}>{t.nav.lesson}</a></li>
                <li><a href={`${home}#courses`}>{t.nav.courses}</a></li>
                <li><a href={`${home}#plus`}>{t.nav.plus}</a></li>
                <li><a href={`${home}#faq`}>{t.nav.faq}</a></li>
                <li><a href={path(locale, "/blog/")}>{t.nav.blog}</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>{t.footer.legal}</h3>
              <ul>
                <li><a href={legal.terms}>{t.footer.terms}</a></li>
                <li><a href={legal.privacy}>{t.footer.privacy}</a></li>
                <li><a href={legal.support}>{t.footer.support}</a></li>
                <li><a href={legal.deleteAccount}>{t.footer.deleteAccount}</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col" id="languages">
              <h3>{t.nav.language}</h3>
              <ul>
                {LOCALES.map((l) => {
                  const d = dict(l);
                  return (
                    <li key={l}>
                      <a href={available.includes(l) ? path(l, rest) : path(l)} hrefLang={d.htmlLang} lang={d.htmlLang}>
                        {d.languageName}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              © 2026 {t.footer.rights} &nbsp; <a href={legal.privacy}>{t.footer.privacy}</a> &nbsp; <a href={legal.terms}>{t.footer.terms}</a>
            </span>
            <a href="https://github.com/Hungi-AI">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** A phone showing a real screenshot of the app (public/images/app/<name>.webp, 640 wide). */
export function Phone({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div className={`device ${className}`}>
      <img src={`/images/app/${name}.webp`} alt="" width={640} height={1391} loading="lazy" decoding="async" />
    </div>
  );
}

/** A drawn scene (3:2, 1536 wide). Frames on this page are taller than 3:2 and crop by cover, so a narrow slot still
 * shows the picture far wider than itself: one 1536 source, never a smaller one picked by the slot's width. */
export function Scene({ name, alt, className = "frame__img" }: { name: string; alt: string; className?: string }) {
  return <img className={className} src={`/images/scenes/${name}-1536.webp`} alt={alt} width={1536} height={1024} loading="lazy" decoding="async" />;
}
