import type { Dict } from "./types";

/** English: the source the other languages are translated from. */
const en: Dict = {
  htmlLang: "en",
  languageName: "English",
  legalLang: "en",

  meta: {
    title: "Hungi AI: a language learning assistant for Vietnamese speakers",
    description:
      "Say a sentence, and Hungi scores it at once and shows what to fix. English from zero to C2 and Japanese for work, a few minutes a day.",
    blogTitle: "Hungi blog",
    blogDescription: "Learning tips and news from the Hungi team.",
  },

  nav: {
    skip: "Skip to content",
    home: "Hungi",
    blog: "Blog",
    download: "Download",
    language: "Language",
  },

  store: {
    appStoreSmall: "Download on the",
    appStore: "App Store",
    playSmall: "Get it on",
    play: "Google Play",
    playSoon: "Coming soon",
  },

  hero: {
    title: "Speak a new language, a few minutes a day.",
    method: "Say it and you can hear it. Read it and you can write it.",
    lead:
      "Hungi is a Phú Quốc puppy who is hungry for words. You say a sentence; Hungi listens, scores it at once and shows the words to fix. Made for Vietnamese speakers, also those who start from zero.",
    alt:
      "Morning at a small café by the sea in Phú Quốc: a woman in her fifties says a sentence to her phone, and Hungi the puppy sits on the table with a paw behind his ear, listening.",
  },

  languages: {
    title: "What you can learn today.",
    body: "One app, one method, more than one language. Pick a course on the Learn tab and switch whenever you like.",
    items: [
      { name: "English", level: "From zero to C2, with British and American voices", status: "On the App Store", available: true },
      { name: "Japanese", level: "Japanese for work: kana, N5 and N4, with furigana", status: "On the App Store", available: true },
      { name: "Mandarin Chinese", level: "Being prepared", status: "In preparation", available: false },
    ],
    ui: "Every explanation, hint and correction is in Vietnamese. The app can also be used in English.",
    alt: "Hungi sits on a wooden pier in Phú Quốc beside three small boats in coral, blue and mint, each carrying a hint of a language: a red post box, a little torii gate and a paper lantern.",
  },

  skills: {
    title: "Four skills in one lesson.",
    body: "Every lesson takes four steps, always in the same order. You say the sentences first, then hear the same sentences again, then read and write.",
    alt: "Four Hungis in a row: one speaking, one with a paw behind his ear to hear, one reading a book, one writing in a notebook with his pencil.",
    items: [
      { name: "Say", body: "Hear the model sentence and say it. Hungi scores it out of 100 and colours the words to fix." },
      { name: "Hear", body: "Hear the same sentences at natural speed and choose the meaning." },
      { name: "Read", body: "A short reading or one grammar point of the lesson." },
      { name: "Write", body: "Write one of the lesson's sentences. At the first levels you write by hand on the screen." },
    ],
    end: "A lesson takes 5 to 10 minutes. At the end Hungi ticks two pairs: said and heard, read and written.",
  },

  japanese: {
    title: "Japanese for work in Japan.",
    body: "The Japanese course starts with the kana and goes through beginner N5 and N4, around the topics of work and daily life in Japan.",
    points: [
      "Kanji show their reading (furigana) above them. You can turn it off in Settings.",
      "Tap the course name on the Learn tab to switch between English and Japanese.",
      "The same four steps in every lesson: say, hear, read, write.",
    ],
    alt: "A small break room at a workplace in Japan: a Vietnamese worker practises a sentence into a phone, and Hungi sits on a stool beside them, a paw behind his ear.",
  },

  call: {
    title: "Call Hungi to practise a real situation.",
    body: "Choose a situation, such as a café, an airport, a hotel or the office, and call Hungi. You speak, Hungi answers, corrects a sentence gently and explains in Vietnamese.",
    points: [
      "Hungi remembers a sentence you got wrong and steers the next call back to it.",
      "When you say that sentence right, Hungi praises you in one line and stops bringing it up.",
      "Ask Hungi about grammar or word choice in the middle of a lesson.",
    ],
    alt: "Evening at home: a man of about sixty sits on a sofa and talks to his phone. Hungi sits beside him and listens; above them is an airport check-in desk, the situation they practise.",
  },

  lookup: {
    title: "Look a word up, or photograph the text.",
    body: "Type a new word into the dictionary. For text on a menu, a sign or a page, take a photograph or choose one you have, and Hungi reads the text in it so you can look words up.",
    points: [
      "Save a word to your word book, and Hungi brings it back for review.",
      "The photograph is read on the phone and is not kept.",
    ],
    alt: "A food stall in Phú Quốc: a woman holds up her phone to photograph the menu board, and Hungi stands on a plastic stool beside her, studying the board through a magnifying glass.",
  },

  play: {
    title: "Review words as play.",
    body: "A word you learnt comes back just before you would forget it. Hungi turns the review into a short game: no clock, and nothing is lost on a wrong answer.",
    points: [
      "**Pairs.** At the end of a review you match each word with its meaning. On a right pair, Hungi eats the word.",
      "**Feed Hungi.** A round of a few minutes with the words due today, eight at most.",
      "A word you got wrong is served once more at the end of the round.",
    ],
    alt: "Hungi munches happily in front of a blue bowl full of word tiles; beside him lie three pairs of matched tiles.",
  },

  path: {
    title: "One path, from zero to C2.",
    body: "In English you start at Foundation with survival sentences, the alphabet, numbers and final sounds, then go up level by level. Not sure of your level? Take the placement test and Hungi finds where you start.",
    points: [
      "A section named Hard to remember collects what Vietnamese learners often mix up: make and do, say and tell, in, on, at, final sounds, word stress.",
    ],
    alt: "A hillside by the sea in Phú Quốc with seven broad terraces up to a lighthouse. Hungi stands on the second one and waves to two learners who step onto the first.",
    stages: ["Foundation", "A1", "A2", "B1", "B2", "C1", "C2"],
    packsTitle: "Topic packs",
    packs: ["Everyday talk", "Travel", "Restaurants and shopping", "Office work", "Job interviews", "Health", "IT", "IELTS Speaking warm-up"],
  },

  plus: {
    title: "Free to learn. Plus to speak more.",
    body: "Hungi locks no lesson. Plus gives you more calls with Hungi, more questions for the assistant each day, a weekly level check and no ads.",
    plans: [
      { name: "Free", lines: ["Every course, the dictionary, review and the placement test", "Calls with Hungi and questions for the assistant, a few each day", "Ads, never during a lesson or while you speak"] },
      { name: "Hungi Plus", lines: ["More calls with Hungi and more questions each day", "A level check every week", "No ads", "Monthly, yearly, or Family for up to 6 people through Family Sharing"] },
    ],
    note: "The app shows the price in your currency before you buy. Plus bought on iPhone or iPad is managed and cancelled in the device's Settings.",
  },

  download: {
    title: "Start with one sentence today.",
    body: "Hungi is on the App Store for iPhone and iPad. The Android version is in testing on Google Play and opens to everyone soon.",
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
