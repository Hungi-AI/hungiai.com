/**
 * The words of the site, one file per language (vi.ts, en.ts, ja.ts, zh.ts), all of this type, so a missing or
 * extra key fails `npm run typecheck`. en.ts is the source the other languages are translated from.
 *
 * Plain text everywhere. No exclamation marks. Never call the product "AI" in running text (the name "Hungi AI" is fine).
 * The page is a stack of screens (taste-skill layout): keep each string about as long as the English one.
 */

export type Locale = "vi" | "en" | "ja" | "zh";

export type LearnLanguage = {
  name: string;
  /** What the course covers, one line. */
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
    /** <title> of the home page: "Hungi: what it is for whom". */
    title: string;
    /** Meta description of the home page, one sentence, max 155 characters, not the title's words. */
    description: string;
    blogTitle: string;
    blogDescription: string;
  };

  nav: {
    skip: string;
    /** One-word nouns in the bar, in this order: the lesson, the courses, Plus, the questions, the blog. */
    lesson: string;
    courses: string;
    plus: string;
    faq: string;
    blog: string;
    /** The main action, word for word the same everywhere it appears (nav, hero, close): "Download Hungi". */
    download: string;
    /** Label of the language menu, e.g. "Language". */
    language: string;
    /** Name of the menu button on a phone, e.g. "Menu". */
    menu: string;
  };

  hero: {
    /** Names what it is and for whom. At most 48 characters in Latin scripts, 18 in Japanese or Chinese. */
    title: string;
    /** One or two sentences with one hard fact. */
    lead: string;
    /** The second button: goes to the lesson section. */
    secondary: string;
    /** One quiet line under the buttons. */
    proof: string;
    /** What the phone picture shows, for people who cannot see it. */
    alt: string;
    /** The small result card over the phone (the app's own words). */
    card: {
      /** The step's name in the app, e.g. "Say". */
      step: string;
      /** The app's line for what it heard; keep {heard} exactly. */
      heard: string;
      /** The app's screen-reader line for the score ring; keep {pct} exactly. */
      score: string;
      /** Label beside the word to fix, e.g. "Fix". */
      fix: string;
    };
  };

  lesson: {
    title: string;
    /** The grey run-on after the title, its own sentence. */
    titleMore: string;
    /** What the three phone screens show. */
    alt: string;
    /** Exactly four, always in this order: say, hear, read, write. */
    steps: { name: string; body: string }[];
    end: string;
  };

  courses: {
    title: string;
    lead: string;
    items: LearnLanguage[];
    /** The levels of the English path, from first to last. */
    /** The app's own interface languages, one sentence. */
    ui: string;
    alt: string;
  };

  plus: {
    title: string;
    titleMore: string;
    /** What both plans include, said once. */
    includes: string;
    /** The paid plan: its name, who it is for, and only what it adds. */
    plan: { name: string; who: string; lines: string[] };
    /** One plain line on the free plan's limits. */
    free: string;
    /** The Talk screen beside it. */
    alt: string;
  };

  call: {
    title: string;
    body: string;
    /** Up to three short facts as plain lines. */
    points: string[];
    /** One link to the Plus section. */
    link: string;
    alt: string;
  };

  review: {
    title: string;
    titleMore: string;
    /** Exactly two cards: look a word up, review as a game. */
    cards: { title: string; body: string; alt: string }[];
  };

  faq: {
    title: string;
    titleMore: string;
    /** Questions in the learner's words (max 60 characters), answers under 50 words starting with the answer. */
    items: { q: string; a: string }[];
    /** Link text to the account deletion page, shown under the last answer. */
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
    readMore: string;
    back: string;
    /** Label before the date of a post, e.g. "Published". */
    published: string;
    /** Shown on a post that also exists in other languages, e.g. "Also in". */
    alsoIn: string;
  };

  footer: {
    tagline: string;
    /** Column heads. */
    product: string;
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
