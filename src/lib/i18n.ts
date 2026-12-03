import en from "@/i18n/en";
import ja from "@/i18n/ja";
import type { Dict, Locale } from "@/i18n/types";
import vi from "@/i18n/vi";
import zh from "@/i18n/zh";

/** The public origin; GitHub Pages serves the site there (custom domain set on the repository). */
export const SITE_URL = "https://hungiai.com";

/** In menu order. vi first: most learners are Vietnamese. */
export const LOCALES: readonly Locale[] = ["vi", "en", "ja", "zh"];
export const DEFAULT_LOCALE: Locale = "vi";

const DICTS: Record<Locale, Dict> = { vi, en, ja, zh };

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

/** The App Store page of "Hungi AI: Trợ lý học ngôn ngữ" (id 6838819091); the store picks the visitor's country. */
export const APP_STORE_URL = "https://apps.apple.com/app/id6838819091";

/**
 * Terms, privacy and account deletion live on xdev.asia (repo xdev-asia/site), in English at the root and in
 * Vietnamese under /vi/. The app and the store listings link there too. #sayitok is the Hungi section.
 */
export function legalLinks(locale: Locale) {
  const base = dict(locale).legalLang === "vi" ? "https://xdev.asia/vi" : "https://xdev.asia";
  return {
    terms: `${base}/terms/#sayitok`,
    privacy: `${base}/privacy/#sayitok`,
    support: `${base}/support/`,
    deleteAccount: `${base}/delete-account/`,
  };
}
