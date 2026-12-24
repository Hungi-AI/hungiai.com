import type { Dict, Locale } from "@/i18n/types";
import { APP_STORE_URL, dict, legalLinks, LOCALES, path } from "@/lib/i18n";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * The page chrome. No client JavaScript: the language menu and the phone menu are <details> elements, so every page
 * works as plain HTML (scripts/strip-next-js.mjs removes Next's runtime from the export).
 */

export const FONT_CSS = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;700;800&display=swap";

/** <head> of every root layout: the app's own typeface (Be Vietnam Pro, app/assets/fonts) and the site's stylesheet. */
export function SiteHead() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONT_CSS} />
      <link rel="stylesheet" href="/site.css" />
    </>
  );
}

/** The main action: the App Store page, the same words in the bar, the hero and the close. */
export function Download({ t, className = "btn btn--primary" }: { t: Dict; className?: string }) {
  return (
    <a className={className} href={APP_STORE_URL} rel="noopener">
      <svg className="btn__apple" viewBox="0 0 14 17" aria-hidden="true">
        <path d="M11.6 9c0-2 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.2.8s-1.7-.8-2.8-.7C2.9 4.3 1.6 5.1.9 6.4c-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.5 2.2 2.6 2.1 1-.1 1.4-.7 2.7-.7s1.6.7 2.7.6c1.1 0 1.8-1 2.5-2 .8-1.2 1.1-2.3 1.1-2.4 0 0-2-.8-2-3.6zM9.5 3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z" fill="currentColor" />
      </svg>
      {t.nav.download}
    </a>
  );
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <a className="brand" href={path(locale)}>
      <img src="/images/icon.png" alt="" width={36} height={36} />
      <span>Hungi AI</span>
    </a>
  );
}

function sections(locale: Locale) {
  const t = dict(locale);
  const home = path(locale);
  return [
    { href: `${home}#ai`, label: t.nav.ai },
    { href: `${home}#courses`, label: t.nav.courses },
    { href: `${home}#plans`, label: t.nav.pricing },
    { href: `${home}#about`, label: t.nav.about },
    { href: path(locale, "/blog/"), label: t.nav.blog },
  ];
}

function LanguageList({ locale, rest, available }: { locale: Locale; rest: string; available: readonly Locale[] }) {
  return (
    <ul className="langs">
      {LOCALES.map((l) => {
        const d = dict(l);
        return (
          <li key={l}>
            <a href={available.includes(l) ? path(l, rest) : path(l)} hrefLang={d.htmlLang} lang={d.htmlLang} aria-current={l === locale ? "true" : undefined}>
              {d.languageName}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const Globe = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="icon">
    <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M1.5 8h13M8 1.5c2 2 2.6 4 2.6 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.4 5.5 5.4 8S6 12.5 8 14.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

/**
 * `rest` is the path after the language ("/", "/blog/", ...); `available` limits the language links to languages
 * where that page exists (a blog post may not exist in every language).
 */
export function Header({ locale, rest, available = LOCALES }: { locale: Locale; rest: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  const onBlog = rest.startsWith("/blog/");
  return (
    <header className="bar">
      <div className="wrap bar__in">
        <a className="skip" href="#top">
          {t.nav.skip}
        </a>
        <Brand locale={locale} />
        <nav className="bar__nav" aria-label="Hungi">
          {sections(locale).map((s) => (
            <a key={s.href} href={s.href} aria-current={onBlog && s.href.endsWith("/blog/") ? "page" : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <details className="pop lang-pop">
          <summary aria-label={t.nav.language}>
            <Globe />
            <span lang={t.htmlLang}>{t.languageName}</span>
          </summary>
          <div className="pop__panel">
            <LanguageList locale={locale} rest={rest} available={available} />
          </div>
        </details>
        <Download t={t} className="btn btn--primary bar__cta" />
        <details className="pop menu-pop">
          <summary aria-label={t.nav.menu}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 6h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </summary>
          <div className="pop__panel menu-pop__panel">
            <nav aria-label={t.nav.menu}>
              {sections(locale).map((s) => (
                <a key={s.href} href={s.href}>
                  {s.label}
                </a>
              ))}
            </nav>
            <Download t={t} />
          </div>
        </details>
      </div>
    </header>
  );
}

export function Footer({ locale, rest = "/", available = LOCALES }: { locale: Locale; rest?: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  const legal = legalLinks(locale);
  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <div className="foot__close">
          <h2>{t.close.title}</h2>
          <p>{t.close.line}</p>
          <Download t={t} className="btn btn--light" />
        </div>
        <div className="foot__grid">
          <div className="foot__brand">
            <Brand locale={locale} />
            <p>{t.footer.tagline}</p>
            <p>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div>
            <h3>{t.footer.product}</h3>
            <ul>
              {sections(locale).map((s) => (
                <li key={s.href}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{t.footer.legal}</h3>
            <ul>
              <li><a href={legal.terms}>{t.footer.terms}</a></li>
              <li><a href={legal.privacy}>{t.footer.privacy}</a></li>
              <li><a href={legal.support}>{t.footer.support}</a></li>
              <li><a href={legal.deleteAccount}>{t.footer.deleteAccount}</a></li>
            </ul>
          </div>
          <div>
            <h3>{t.nav.language}</h3>
            <LanguageList locale={locale} rest={rest} available={available} />
          </div>
        </div>
        <p className="foot__legal">
          © 2026 {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

/** A phone showing a real screenshot of the app (public/images/app/<name>.webp, 640 x 1391). */
export function Phone({ name, alt = "", className = "", eager = false }: { name: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <div className={`phone ${className}`}>
      <img src={`/images/app/${name}.webp`} alt={alt} width={640} height={1391} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

/**
 * The hero's listening card: the app's Speaking result for one sentence, drawn in HTML so it speaks the page's
 * language. The words light up as if heard, one after another, then the score fills: the page's one moment of motion
 * (none with prefers-reduced-motion).
 */
export function ListeningCard({ t }: { t: Dict }) {
  const c = t.hero.card;
  const words: { w: string; ok: boolean }[] = [
    { w: "Nice", ok: true },
    { w: "to", ok: true },
    { w: "meet", ok: false },
    { w: "you.", ok: true },
  ];
  const bars = [6, 12, 20, 14, 26, 18, 30, 22, 12, 24, 34, 20, 28, 16, 10, 22, 30, 18, 12, 8, 16, 24, 14, 6];
  return (
    <figure className="listen" role="img" aria-label={c.alt}>
      <div className="listen__head" aria-hidden="true">
        <span className="listen__skill">
          <i />
          {c.step}
        </span>
        <span className="listen__ring" title={fill(c.score, { pct: 86 })}>
          <b>86</b>
          <small>/100</small>
        </span>
      </div>
      <p className="listen__sentence" lang="en" aria-hidden="true">
        {words.map((x, i) => (
          <span key={x.w} className={x.ok ? "w w--ok" : "w w--fix"} style={{ ["--i" as string]: i }}>
            {x.w}
          </span>
        ))}
      </p>
      <div className="listen__wave" aria-hidden="true">
        {bars.map((h, i) => (
          <i key={i} style={{ height: `${h}px`, ["--i" as string]: i }} />
        ))}
      </div>
      <div className="listen__foot" aria-hidden="true">
        <p className="listen__verdict">{c.verdict}.</p>
        <p className="listen__heard">
          <span>{c.heard}</span> <q lang="en">Nice to meat you.</q>
        </p>
        <p className="listen__fix">
          <span className="chip">{c.fix}</span> <span lang="en">meet</span>
        </p>
      </div>
    </figure>
  );
}
