/**
 * The words of the site, one file per language (en.ts, vi.ts, ko.ts, th.ts, id.ts, ja.ts, zh.ts), all of this type,
 * so a missing or extra key fails `npm run typecheck`. en.ts is the source the other languages are translated from.
 *
 * The seven languages are the app's own interface languages (app/src/i18n/langs.ts); product words (topic pack,
 * Remove ads for good, Why?, Talk with Hungi, the four skills) are taken from the app's catalogue in each language
 * (app/src/i18n/catalog/<lang>) so the site and the app say the same thing.
 *
 * Plain text everywhere. No exclamation marks. Claim only what the app does (2.0): it runs on the phone, with no
 * account, friends or subscription. The offline dictionaries give meanings in Vietnamese only, the camera reads English
 * only, and only the phone's own AI model grades writing and speaking in mock tests, so the text says so. The learning
 * assistant chat is hidden in the app, so the site never offers it.
 */

export type Locale = "en" | "vi" | "ko" | "th" | "id" | "ja" | "zh";

export type Course = {
  /** The language's name in this page's language. */
  name: string;
  /** The world's glyph in the app: "Aa", "あ", "中". */
  glyph: string;
  /** One line: what the course covers. */
  line: string;
  /** The levels, first to last, as the app names them. */
  levels: string[];
};

export type Dict = {
  /** BCP 47 tag for <html lang> and hreflang. */
  htmlLang: string;
  /** The language's own name, shown in the language menu. */
  languageName: string;

  meta: {
    /** <title> of the home page. */
    title: string;
    /** Meta description of the home page, one sentence, max 155 characters, not the title's words. */
    description: string;
    blogTitle: string;
    blogDescription: string;
  };

  nav: {
    skip: string;
    /** Short nouns in the bar, in this order. */
    ai: string;
    courses: string;
    /** Leads to #plans. */
    pricing: string;
    about: string;
    blog: string;
    /** The main action, the same everywhere it appears: "Download Hungi". */
    download: string;
    /** Label of the language menu. */
    language: string;
    menu: string;
  };

  hero: {
    /** What it is, at most about 52 characters in Latin scripts. */
    title: string;
    lead: string;
    /** One quiet line under the buttons: where it runs. */
    proof: string;
    /** The listening card: the app's own words. */
    card: {
      /** "Speaking", the skill's name. */
      step: string;
      /** The app's verdict for a near miss: "Almost there". */
      verdict: string;
      /** "What I heard". */
      heard: string;
      /** Screen-reader line for the score ring; keep {pct}. */
      score: string;
      /** Label before the word to fix. */
      fix: string;
      /** For people who cannot see the card. */
      alt: string;
    };
  };

  ai: {
    title: string;
    lead: string;
    /** Exactly four, in this order: scores, talks, explains, levels. */
    items: { name: string; body: string }[];
    /** One line on the phone's own model and photos. */
    device: string;
    /** Alt text of the two phones (speaking result, Talk with Hungi). */
    altSpeak: string;
    altTalk: string;
  };

  lesson: {
    title: string;
    lead: string;
    /** Exactly four, in the app's order: speaking, listening, reading, writing. */
    steps: { name: string; body: string }[];
    alt: string;
  };

  courses: {
    title: string;
    lead: string;
    /** English, Japanese, Mandarin, in that order. */
    items: Course[];
  };

  native: {
    title: string;
    body: string;
  };

  more: {
    title: string;
    /** Short named features, each one sentence. */
    items: { name: string; body: string }[];
    altDict: string;
    altIpa: string;
  };

  plans: {
    title: string;
    lead: string;
    free: { name: string; lines: string[] };
    /** The one purchase, named as in the app (account.noAds.title). */
    noAds: { name: string; lines: string[] };
    /** The price is shown in the app, in the buyer's currency. */
    note: string;
  };

  about: {
    title: string;
    body: string;
    /** Facts as label and value. */
    facts: { label: string; value: string }[];
    founderRole: string;
    contact: string;
  };

  faq: {
    title: string;
    /**
     * Questions in the learner's words, answers under 50 words starting with the answer. The page puts the account
     * deletion link after the last one.
     */
    items: { q: string; a: string }[];
    deleteLink: string;
  };

  close: {
    title: string;
    line: string;
  };

  blog: {
    title: string;
    lead: string;
    empty: string;
    back: string;
    published: string;
    alsoIn: string;
    /** Shown above posts listed from another language when this language has none. */
    otherLanguages: string;
  };

  footer: {
    tagline: string;
    product: string;
    legal: string;
    terms: string;
    privacy: string;
    support: string;
    deleteAccount: string;
    /** "© 2026 xDev. Hungi AI is made by xDev." style line after the year. */
    rights: string;
  };

  /** Shown on legal pages whose text is in English. */
  englishNote: string;

  notFound: {
    title: string;
    body: string;
    home: string;
  };
};
