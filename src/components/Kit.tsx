import { FONT_CSS } from "@/app/fonts";

/**
 * The taste-skill kit (public/assets, MIT, see LICENSE-taste-skill.txt) as its starter.html loads it. Every root
 * layout renders <KitHead/> in <head> and <KitScripts/> at the end of <body>, and puts KIT_HTML on <html>.
 *
 * The built pages ship without Next's client runtime (scripts/strip-next-js.mjs): the site has no React state, and
 * the kit's scripts change the DOM (the phone menu, the moment's stage), which React hydration would undo.
 */

/** <html> data attributes from the deal: software page, round radius (consumer app), sky lit ground, arrow buttons. */
export const KIT_HTML = {
  "data-type": "software",
  "data-radius": "round",
  "data-ground": "sky",
  "data-buttons": "arrow",
  "data-motion": "",
} as const;

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
];

/** Hero entrance guard (motion.md) and the moments guard (moments.md), before the first paint. */
const GUARDS =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export function KitHead({ moments = true }: { moments?: boolean }) {
  return (
    <>
      <meta name="site-kind" content="software" />
      <meta name="page-type" content="software" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONT_CSS} />
      {KIT_CSS.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      <link rel="stylesheet" href="/brand.css" />
      <script dangerouslySetInnerHTML={{ __html: GUARDS }} />
      <script src="/assets/backgrounds/backgrounds.js" />
      {moments ? (
        <>
          <link rel="modulepreload" href="/assets/moments/moments.js" />
          <link rel="modulepreload" href="/assets/moments/lib.js" />
          <link rel="modulepreload" href="/assets/moments/line-carries-colour/moment.js" />
        </>
      ) : null}
    </>
  );
}

export function KitScripts() {
  return (
    <>
      <script type="module" src="/assets/system.js" />
      <script type="module" src="/assets/motion/motion.js" />
      <script type="module" src="/assets/layout/layout.js" />
    </>
  );
}
