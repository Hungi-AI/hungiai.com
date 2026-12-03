import { SkillBand } from "@/components/Chrome";
import { DEFAULT_LOCALE, dict, LOCALES, path } from "@/lib/i18n";

/**
 * "/": sends the visitor to the language of their browser (navigator.languages), Vietnamese otherwise. GitHub
 * Pages cannot redirect by language, so this is a small inline script; without JS the four links below are the page.
 */
const pick = `(function(){var m={vi:"vi",en:"en",ja:"ja",zh:"zh"},l=(navigator.languages||[navigator.language||""]);for(var i=0;i<l.length;i++){var k=(l[i]||"").toLowerCase().split("-")[0];if(m[k]){location.replace("/"+m[k]+"/");return}}location.replace("/${DEFAULT_LOCALE}/")})();`;

export default function Chooser() {
  return (
    <main className="chooser">
      <SkillBand />
      <div className="chooser__box">
        <img src="/images/scenes/hungi-hello.webp" alt="" width={160} height={160} />
        <h1>Hungi AI</h1>
        <ul>
          {LOCALES.map((l) => (
            <li key={l}>
              <a href={path(l)} hrefLang={dict(l).htmlLang} lang={dict(l).htmlLang}>
                {dict(l).languageName}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <script dangerouslySetInnerHTML={{ __html: pick }} />
    </main>
  );
}
