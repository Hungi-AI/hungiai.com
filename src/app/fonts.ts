import { Be_Vietnam_Pro } from "next/font/google";

/**
 * Be Vietnam Pro: drawn for Vietnamese, so its stacked diacritics (ệ, ồ, ữ) sit right at every size. Downloaded at
 * build time and served from this site. Japanese and Chinese glyphs come from the system fonts in --font-cjk.
 */
export const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "600", "800"],
  display: "swap",
  variable: "--font-be",
});
