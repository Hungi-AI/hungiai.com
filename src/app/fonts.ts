/**
 * The pairing taste-skill dealt for a software page (start.mjs deal: instrument, gabarito, onest). The first two
 * have no Vietnamese subset on Google Fonts, so the page takes the third: Onest with JetBrains Mono, both with a
 * Vietnamese subset. Loaded from Google Fonts with display=swap, the link start.mjs prints (next/font's data for
 * Onest lists no Vietnamese subset, so it cannot serve it). Japanese and Chinese glyphs come from the system
 * stacks in brand.css (:lang(ja), :lang(zh-Hant)).
 */
export const FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap";
