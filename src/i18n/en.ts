import type { Dict } from "./types";

/** English: the source the other languages are translated from. */
const en: Dict = {
  htmlLang: "en",
  languageName: "English",

  meta: {
    title: "Hungi AI: the AI language tutor that listens to you speak",
    description: "Say a sentence and Hungi scores it out of 100, marks the word to fix and explains why in your language. Learn English, Japanese or Mandarin.",
    blogTitle: "Hungi blog",
    blogDescription: "Learning tips and news from the Hungi team.",
  },

  nav: {
    skip: "Skip to content",
    ai: "How it works",
    courses: "Courses",
    pricing: "Pricing",
    about: "About",
    blog: "Blog",
    download: "Download Hungi",
    language: "Language",
    menu: "Menu",
  },

  hero: {
    title: "The AI tutor that listens to every word you say",
    lead: "Say a sentence. Hungi scores it out of 100, marks the word to fix and explains it in your own language. English, Japanese or Mandarin, 5 to 10 minutes a lesson.",
    proof: "Free on the App Store for iPhone and iPad. Android is in testing on Google Play.",
    card: {
      step: "Speaking",
      verdict: "Almost there",
      heard: "What I heard",
      score: "This sentence scored {pct} out of 100",
      fix: "Fix",
      alt: "Hungi's speaking result: the sentence “Nice to meet you” scored 86 out of 100. Hungi heard “meat”, so “meet” is marked to fix.",
    },
  },

  ai: {
    title: "What the AI does in every lesson",
    lead: "Hungi hears you, answers you and checks your work. Four things it does for you:",
    items: [
      { name: "Scores how you speak", body: "Every sentence you repeat in a lesson gets a score out of 100. Words you said right turn green, and the one to fix is marked with what Hungi heard." },
      { name: "Talks with you", body: "Call Hungi and role-play at a café, an airport, a hotel or work. Hungi answers and corrects you gently." },
      { name: "Explains why", body: "Got an answer wrong? Tap Why? and Hungi explains it in your language, checked against the lesson's answer key." },
      { name: "Finds your level", body: "A short talk with Hungi estimates your English level. CEFR mock tests for English run from A1 to C2." },
    ],
    device: "On phones with their own AI model (Apple Intelligence on iPhone, Gemini Nano on Android), that model writes Hungi's replies, brings back sentences you missed and grades writing and speaking in mock tests. Other phones use prepared answers and do not grade those two parts. Photos you look up are read on the phone and never kept.",
    altSpeak: "Hungi's speaking screen after a try: “Thank you” scored 50 out of 100, with the missing word to say again.",
    altTalk: "Talk with Hungi: today's suggested situation is the airport, with more situations below.",
  },

  lesson: {
    title: "Speak, listen, read, write, in that order",
    lead: "Say it and you can hear it. Read it and you can write it.",
    steps: [
      { name: "Speaking", body: "Listen to the model sentence and say it. Hungi scores it and colours the words to fix." },
      { name: "Listening", body: "Hear the same sentences at real speed, then pick the meaning." },
      { name: "Reading", body: "A short text or one grammar point from the lesson." },
      { name: "Writing", body: "Write a sentence from the lesson. In the early levels you write by hand on the screen." },
    ],
    alt: "The start of a lesson in Hungi: today's lesson with its four skills.",
  },

  courses: {
    title: "Three languages, from the first word up",
    lead: "Not sure where to start in English? A test finds your level first. Japanese and Mandarin start from the beginning. You can switch courses at any time.",
    items: [
      { name: "English", glyph: "Aa", line: "From the first sounds to C2, with British and American voices.", levels: ["Foundation", "Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] },
      { name: "Japanese", glyph: "あ", line: "Kana first, then JLPT N5 and N4, with furigana over the kanji.", levels: ["Foundation", "Kana", "N5", "N4"] },
      { name: "Mandarin", glyph: "中", line: "Pinyin and tones, then HSK 1–2 Chinese for work, in simplified characters.", levels: ["Pinyin and tones", "HSK 1–2"] },
    ],
  },

  native: {
    title: "Hungi explains lessons in your language",
    body: "Hints and explanations come in the language you choose. Switch it in the app at any time.",
  },

  more: {
    title: "Also in the app",
    items: [
      { name: "Offline dictionary", body: "English, Japanese and Chinese words with meanings in Vietnamese. It is inside the app and works without a connection." },
      { name: "Look up with your camera", body: "Take a photo of an English menu or sign, then tap a word. The photo is read on the phone and never kept." },
      { name: "44 sound videos", body: "A short video for every English sound, with how to shape your mouth." },
      { name: "Review as a game", body: "Feed Hungi the words due today. Each word comes back just before you would forget it." },
      { name: "No account needed", body: "Lessons, review, sound videos and mock tests are inside the app. Your progress is kept on your phone." },
      { name: "Topic packs", body: "Short sets of English lessons for everyday talk, travel, eating out, the doctor, office work and job interviews." },
    ],
    altDict: "Hungi's dictionary: the word “daughter” with British and American pronunciation and example sentences.",
    altIpa: "The /æ/ sound in Hungi: a short video and how to shape your mouth.",
  },

  plans: {
    title: "Everything is free. Pay once to remove the ads.",
    lead: "Lessons, the tutor and mock tests are free for everyone, with no daily limit. There is no subscription.",
    free: {
      name: "Free",
      lines: ["Every course, lesson and review", "Calls with Hungi, level checks and mock tests, with no daily limit", "Every topic pack", "Ads, at most 3 a day"],
    },
    noAds: {
      name: "Remove ads for good",
      lines: ["No more ads anywhere in the app", "One single payment that never renews", "Works on every device with the same Apple or Google account"],
    },
    note: "The app shows the price in your own currency before you buy.",
  },

  about: {
    title: "About Hungi AI",
    body: "Hungi AI is made by xDev. Hungi, our mascot, is a puppy from Phú Quốc who is hungry for words. We started with Vietnamese learners. Today the app explains every lesson in seven languages.",
    facts: [
      { label: "On the App Store", value: "Since 29 November 2026" },
      { label: "Courses", value: "English, Japanese, Mandarin" },
      { label: "App languages", value: "7" },
      { label: "Android", value: "In testing on Google Play" },
    ],
    founderRole: "Founder",
    contact: "Write to us",
  },

  faq: {
    title: "Questions",
    items: [
      { q: "Which phones does Hungi work on?", a: "iPhone and iPad, from the App Store. Android is in testing on Google Play and will open to everyone soon." },
      { q: "Is Hungi free?", a: "Yes. Every lesson, the tutor and all mock tests are free, with ads and no daily limit. A one-time purchase in the app removes the ads for good." },
      { q: "Which languages can I learn?", a: "English from the first sounds to C2, Japanese up to JLPT N4, and Mandarin from pinyin to HSK 1–2." },
      { q: "I have Hungi Plus from version 1.x. How do I cancel it?", a: "Version 1.x no longer works, so cancel the plan if you still have it. Do it in the store: on iPhone or iPad, in Settings under your Apple Account's subscriptions; on Android, in Google Play under Subscriptions. Updating to 2.0 does not cancel it." },
      { q: "How do I delete my account or data?", a: "Hungi 2.0 has no account: delete your learning data in the app's Settings. If you used version 1.x, your account on our old server is already deleted. How to delete what is left is explained here:" },
    ],
    deleteLink: "Account deletion page",
  },

  close: {
    title: "Start with one sentence today.",
    line: "Free on the App Store, for iPhone and iPad.",
  },

  blog: {
    title: "Blog",
    lead: "Learning tips, new lessons and news from the Hungi team.",
    empty: "No posts in this language yet.",
    back: "All posts",
    published: "Published",
    alsoIn: "Also in",
    otherLanguages: "Posts in other languages",
  },

  footer: {
    tagline: "The AI language tutor that listens.",
    product: "Hungi",
    legal: "Legal",
    terms: "Terms of Use",
    privacy: "Privacy Policy",
    support: "Support",
    deleteAccount: "Delete account",
    rights: "xDev. Hungi AI is made by xDev.",
  },

  englishNote: "This page is shown in English.",

  notFound: {
    title: "This page does not exist.",
    body: "The link may be old or mistyped.",
    home: "Go to the Hungi home page",
  },
};

export default en;
