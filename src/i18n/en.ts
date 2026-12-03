import type { Dict } from "./types";

/** English: the source the other languages are translated from. */
const en: Dict = {
  htmlLang: "en",
  languageName: "English",
  legalLang: "en",

  meta: {
    title: "Hungi: English and Japanese lessons for Vietnamese speakers",
    description: "Say a sentence and Hungi scores it out of 100, then marks the words to fix. Lessons of 5 to 10 minutes on iPhone and iPad.",
    blogTitle: "Hungi blog",
    blogDescription: "Learning tips and news from the Hungi team.",
  },

  nav: {
    skip: "Skip to content",
    lesson: "Lessons",
    courses: "Courses",
    plus: "Plus",
    faq: "Questions",
    blog: "Blog",
    download: "Download Hungi",
    language: "Language",
    menu: "Menu",
  },

  hero: {
    title: "English and Japanese for Vietnamese speakers",
    lead: "Say a sentence and Hungi scores it out of 100, then marks the words to fix. Each lesson takes 5 to 10 minutes.",
    secondary: "See a lesson",
    proof: "For iPhone and iPad. Android is in testing.",
    alt: "Hungi's home screen with today's lesson, and a spoken sentence scored 86 out of 100 with one word to fix.",
    card: {
      step: "Say",
      heard: "I heard: “{heard}”",
      score: "Score for this sentence: {pct} out of 100",
      fix: "Fix",
    },
  },

  lesson: {
    title: "One lesson, four steps.",
    titleMore: "Always in the same order.",
    alt: "Three screens from the app: the start of a lesson with its four steps, a listening question, and the course path.",
    steps: [
      { name: "Say", body: "Hear the model sentence and say it. Hungi scores it out of 100 and colours the words to fix." },
      { name: "Hear", body: "Hear the same sentences at natural speed and choose the meaning." },
      { name: "Read", body: "A short reading, or one grammar point of the lesson." },
      { name: "Write", body: "Write one of the lesson's sentences. At the first levels you write by hand on the screen." },
    ],
    end: "At the end, Hungi ticks two pairs: said and heard, read and written.",
  },

  courses: {
    title: "English from zero to C2. Japanese for work.",
    lead: "Pick a course on the Learn tab and switch whenever you like. Not sure of your level? The placement test finds where you start.",
    items: [
      { name: "English", level: "Foundation to C2, with British and American voices", status: "On the App Store", available: true },
      { name: "Japanese", level: "Kana, N5 and N4 for work in Japan, with furigana", status: "On the App Store", available: true },
      { name: "Mandarin Chinese", level: "The course is being written", status: "In preparation", available: false },
    ],
    ui: "Every explanation, hint and correction is in Vietnamese. The app can also be used in English.",
    alt: "Hungi waves from a sunny wooden pier in Phú Quốc beside three small boats carrying a red post box, a torii gate and a red lantern.",
  },

  plus: {
    title: "Free to learn.",
    titleMore: "Plus to talk more.",
    includes: "Both plans include every course, the dictionary, review and the placement test.",
    plan: { name: "Hungi Plus", who: "For more speaking practice", lines: ["More calls with Hungi and more questions for the assistant each day", "A level check every week", "Every topic pack marked Plus", "No ads", "Monthly, yearly, or Family for up to 6 people"] },
    free: "On the free plan you call Hungi and ask the assistant a few times a day, try the first lesson of each Plus pack, and see ads, never during a lesson or while you speak.",
    alt: "Hungi’s speaking screen: today’s suggested situation is the airport, with more situations below to call Hungi about.",
  },

  call: {
    title: "Call Hungi to practise a real situation.",
    body: "Choose a situation, such as a café, an airport, a hotel or the office, and call Hungi. You speak, Hungi answers, corrects a sentence gently and explains in Vietnamese.",
    points: [
      "Hungi remembers a sentence you got wrong and brings the next call back to it.",
      "When you say that sentence right, Hungi stops bringing it up.",
      "Ask about grammar or word choice in the middle of a lesson.",
    ],
    link: "See what Plus adds",
    alt: "Evening at home: a man of about sixty talks to his phone on the sofa while Hungi listens beside him; above them is an airport check-in desk, the situation they practise.",
  },

  review: {
    title: "Look words up, then review them through play.",
    titleMore: "Each word comes back just before you would forget it.",
    cards: [
      {
        title: "Look up a word or photograph the text",
        body: "Type a word into the dictionary, or photograph a menu or a sign. The photograph is read on the phone and is not kept.",
        alt: "A food stall in Phú Quốc: a woman photographs the menu board with her phone while Hungi studies it through a magnifying glass.",
      },
      {
        title: "Feed Hungi the words due today",
        body: "A round of a few minutes, eight words at most, with no clock. On a right pair Hungi eats the word, and a word you missed comes back at the end.",
        alt: "Hungi munches happily in front of a blue bowl of word tiles, with three matched pairs of tiles beside him.",
      },
    ],
  },

  faq: {
    title: "Questions.",
    titleMore: "About the app, Plus and your account.",
    items: [
      { q: "Which phones can I use?", a: "iPhone and iPad, from the App Store. The Android version is in testing on Google Play and opens to everyone soon." },
      { q: "Is Hungi free?", a: "Yes. Every course is free, and so are the dictionary and review. Plus adds more calls and questions each day, a weekly level check, every topic pack marked Plus and no ads." },
      { q: "How much does Plus cost?", a: "The app shows the price in your currency before you buy. You can choose monthly, yearly, or Family for up to 6 people." },
      { q: "How do I cancel Plus?", a: "Plus bought on iPhone or iPad is managed and cancelled in the device's Settings, under your Apple account's subscriptions." },
      { q: "How do I delete my account?", a: "In the app, or by following the steps on the account deletion page. Your learning data is deleted with it." },
    ],
    deleteLink: "Account deletion page",
  },

  close: {
    title: "Start with one sentence today.",
    line: "Free on the App Store for iPhone and iPad.",
  },

  blog: {
    title: "Blog",
    lead: "Learning tips, new lessons and news from the Hungi team.",
    empty: "No posts in this language yet.",
    readMore: "Read",
    back: "All posts",
    published: "Published",
    alsoIn: "Also in",
  },

  footer: {
    tagline: "A language learning assistant for Vietnamese speakers.",
    product: "Hungi",
    legal: "Legal",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    support: "Support",
    deleteAccount: "Delete your account",
    rights: "Hungi AI",
  },

  notFound: {
    title: "This page does not exist.",
    body: "The link may be old or mistyped.",
    home: "Go to the Hungi home page",
  },
};

export default en;
