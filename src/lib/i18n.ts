import en from "@/i18n/en";
import id from "@/i18n/id";
import ja from "@/i18n/ja";
import ko from "@/i18n/ko";
import th from "@/i18n/th";
import type { Dict, Locale } from "@/i18n/types";
import vi from "@/i18n/vi";
import zh from "@/i18n/zh";

/** The public origin; GitHub Pages serves the site there (custom domain set on the repository). */
export const SITE_URL = "https://hungiai.com";

/**
 * The app's seven interface languages (app/src/i18n/langs.ts), in menu order: English first (the site's default and
 * the app's fallback), then the app's own picker order.
 */
export const LOCALES: readonly Locale[] = ["en", "vi", "ko", "th", "id", "ja", "zh"];
export const DEFAULT_LOCALE: Locale = "en";

const DICTS: Record<Locale, Dict> = { en, vi, ko, th, id, ja, zh };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function dict(locale: Locale): Dict {
  return DICTS[locale];
}

/** A site path in a language: path("vi", "/blog/") is "/vi/blog/". `rest` starts and ends with "/". */
export function path(locale: Locale, rest = "/"): string {
  return `/${locale}${rest}`;
}

/** hreflang alternates for a path that exists in the given languages (all of them by default). */
export function alternates(rest: string, locales: readonly Locale[] = LOCALES) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[DICTS[l].htmlLang] = path(l, rest);
  if (rest === "/") languages["x-default"] = "/";
  return languages;
}

/** The App Store page of Hungi AI (id 6838819091); the store picks the visitor's country. */
export const APP_STORE_URL = "https://apps.apple.com/app/id6838819091";

/** The pages of the site itself: terms, privacy, support and account deletion, in every language (src/lib/legal.ts). */
export function legalLinks(locale: Locale) {
  return {
    terms: path(locale, "/terms/"),
    privacy: path(locale, "/privacy/"),
    support: path(locale, "/support/"),
    deleteAccount: path(locale, "/delete-account/"),
  };
}
