/**
 * The words of the site, one file per language (vi.ts, en.ts, ja.ts, zh.ts), all of this type, so a missing or
 * extra key fails `npm run typecheck`. en.ts is the source the other languages are translated from.
 *
 * Inline marks allowed in strings that say so: **bold** only. Everything else is plain text.
 */

export type Locale = "vi" | "en" | "ja" | "zh";

/** A part of the product page: words on one side, a drawn scene on the other. */
export type Feature = {
  title: string;
  body: string;
  /** Short lines under the body. **bold** allowed. */
  points: string[];
  /** What the picture shows, for people who cannot see it. */
  alt: string;
};

export type LearnLanguage = {
  name: string;
  /** What the course covers, e.g. "From zero to C2". */
  level: string;
  /** "On the App Store" or "In preparation". */
  status: string;
  available: boolean;
};

export type Dict = {
  /** BCP 47 tag for <html lang> and hreflang: vi, en, ja, zh-Hant. */
  htmlLang: string;
  /** The language's own name, shown in the language menu. */
  languageName: string;
  /** Which language of the legal pages on xdev.asia to link (only vi and en exist). */
  legalLang: "vi" | "en";

  meta: {
    /** <title> of the home page. */
    title: string;
    /** Meta description of the home page, max 155 characters. */
    description: string;
    blogTitle: string;
    blogDescription: string;
  };

  nav: {
    skip: string;
    home: string;
    blog: string;
    download: string;
    /** Label of the language menu, e.g. "Language". */
    language: string;
  };

  store: {
    /** Small line above the store name, e.g. "Download on the". */
    appStoreSmall: string;
    appStore: string;
    playSmall: string;
    play: string;
    /** Shown on the Google Play button while it is not public. */
    playSoon: string;
  };

  hero: {
    title: string;
    method: string;
    lead: string;
    alt: string;
  };

  languages: {
    title: string;
    body: string;
    items: LearnLanguage[];
    /** The app's own interface languages, one sentence. */
    ui: string;
    alt: string;
  };

  skills: {
    title: string;
    body: string;
    alt: string;
    /** Exactly four, always in this order: say, hear, read, write. */
    items: { name: string; body: string }[];
    end: string;
  };

  japanese: Feature;
  call: Feature;
  lookup: Feature;
  play: Feature;

  path: Feature & {
    stages: string[];
    packsTitle: string;
    packs: string[];
  };

  plus: {
    title: string;
    body: string;
    plans: { name: string; lines: string[] }[];
    note: string;
  };

  download: {
    title: string;
    body: string;
  };

  blog: {
    title: string;
    lead: string;
    empty: string;
    readMore: string;
    back: string;
    /** Label before the date of a post, e.g. "Published". */
    published: string;
    /** Shown on a post that also exists in other languages, e.g. "Also in". */
    alsoIn: string;
  };

  footer: {
    tagline: string;
    legal: string;
    terms: string;
    privacy: string;
    support: string;
    deleteAccount: string;
    rights: string;
  };

  notFound: {
    title: string;
    body: string;
    home: string;
  };
};
