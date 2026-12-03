import type { Locale } from "@/i18n/types";
import { APP_STORE_URL, dict, legalLinks, LOCALES, path } from "@/lib/i18n";

/** The four skill colours of the app, always in lesson order: say, hear, read, write (app/src/skills.ts). */
export const SKILL_COLOURS = ["var(--say)", "var(--hear)", "var(--read)", "var(--write)"] as const;

/** The four colours as one band, as under a lesson in the app. Decorative. */
export function SkillBand({ className = "" }: { className?: string }) {
  return (
    <span className={`band ${className}`} aria-hidden="true">
      {SKILL_COLOURS.map((c) => (
        <i key={c} style={{ background: c }} />
      ))}
    </span>
  );
}

/**
 * Links to the same page in the other languages. `rest` is the path after the language ("/", "/blog/", ...);
 * `available` limits the menu to languages where that page exists (a blog post may not exist in every language).
 */
export function LanguageMenu({ locale, rest, available = LOCALES }: { locale: Locale; rest: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  return (
    <details className="langs">
      <summary>
        <span className="sr">{t.nav.language}: </span>
        {t.languageName}
      </summary>
      <ul>
        {LOCALES.map((l) => {
          const d = dict(l);
          const href = available.includes(l) ? path(l, rest) : path(l);
          return (
            <li key={l}>
              <a href={href} hrefLang={d.htmlLang} lang={d.htmlLang} aria-current={l === locale ? "true" : undefined}>
                {d.languageName}
              </a>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export function Header({ locale, rest, available }: { locale: Locale; rest: string; available?: readonly Locale[] }) {
  const t = dict(locale);
  return (
    <header className="top">
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <div className="wrap top__row">
        <a className="brand" href={path(locale)}>
          <img src="/images/icon.png" alt="" width={36} height={36} />
          <span>Hungi</span>
        </a>
        <nav className="top__nav" aria-label="Hungi">
          <a href={path(locale, "/blog/")} aria-current={rest.startsWith("/blog/") ? "page" : undefined}>
            {t.nav.blog}
          </a>
          <a className="top__get" href={`${path(locale)}#download`}>
            {t.nav.download}
          </a>
          <LanguageMenu locale={locale} rest={rest} available={available} />
        </nav>
      </div>
      <SkillBand className="top__band" />
    </header>
  );
}

export function StoreButtons({ locale }: { locale: Locale }) {
  const t = dict(locale).store;
  return (
    <div className="stores">
      <a className="store" href={APP_STORE_URL} rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="26" height="26">
          <path
            fill="currentColor"
            d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.5zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.64-1.05 1.68-.92 2.67.97.07 1.96-.49 2.56-1.22z"
          />
        </svg>
        <span>
          <small>{t.appStoreSmall}</small>
          {t.appStore}
        </span>
      </a>
      <span className="store store--off" aria-disabled="true">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24">
          <path fill="currentColor" d="M4 2.5v19l10-9.5L4 2.5zm11.4 10.8 2.6 2.5-11.6 6.3 9-8.8zm0-2.6L6.4 1.9 18 8.2l-2.6 2.5zm3.9-1.8 2.7 1.5c.7.4.7 1.4 0 1.8l-2.7 1.5-2.8-2.4 2.8-2.4z" />
        </svg>
        <span>
          <small>{t.playSmall}</small>
          {t.play}
          <em>{t.playSoon}</em>
        </span>
      </span>
    </div>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const legal = legalLinks(locale);
  return (
    <footer className="foot">
      <SkillBand />
      <div className="wrap foot__grid">
        <div>
          <a className="brand brand--inv" href={path(locale)}>
            <img src="/images/icon.png" alt="" width={36} height={36} />
            <span>Hungi</span>
          </a>
          <p className="foot__tag">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footer.legal}>
          <h2 className="foot__h">{t.footer.legal}</h2>
          <ul>
            <li>
              <a href={legal.terms}>{t.footer.terms}</a>
            </li>
            <li>
              <a href={legal.privacy}>{t.footer.privacy}</a>
            </li>
            <li>
              <a href={legal.support}>{t.footer.support}</a>
            </li>
            <li>
              <a href={legal.deleteAccount}>{t.footer.deleteAccount}</a>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.nav.language}>
          <h2 className="foot__h">{t.nav.language}</h2>
          <ul>
            {LOCALES.map((l) => (
              <li key={l}>
                <a href={path(l)} hrefLang={dict(l).htmlLang} lang={dict(l).htmlLang}>
                  {dict(l).languageName}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="wrap foot__rights">
        © 2026 {t.footer.rights} · <a href="https://github.com/Hungi-AI">GitHub</a>
      </p>
    </footer>
  );
}

/** A drawn scene (3:2): 768 and 1536 wide, the browser picks by the slot's width. */
export function Scene({ name, alt, eager, sizes = "(min-width: 960px) 50vw, 100vw" }: { name: string; alt: string; eager?: boolean; sizes?: string }) {
  return (
    <img
      className="scene"
      src={`/images/scenes/${name}-1536.webp`}
      srcSet={`/images/scenes/${name}-768.webp 768w, /images/scenes/${name}-1536.webp 1536w`}
      sizes={sizes}
      alt={alt}
      width={1536}
      height={1024}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}
