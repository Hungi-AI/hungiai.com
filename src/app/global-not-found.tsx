import type { Metadata } from "next";
import { SiteHead } from "@/components/Site";
import { dict, LOCALES, path } from "@/lib/i18n";

/** 404.html for any URL that matches no page. The language is unknown here, so it speaks all seven. */
export const metadata: Metadata = { title: "404 | Hungi AI", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <SiteHead />
      </head>
      <body>
        <main className="chooser" id="top">
          <div className="chooser__box">
            <img src="/images/hungi-chomp.png" alt="" width={160} height={160} />
            <h1>404</h1>
            <ul className="missing">
              {LOCALES.map((l) => {
                const t = dict(l);
                return (
                  <li key={l} lang={t.htmlLang}>
                    <strong>{t.notFound.title}</strong> {t.notFound.body}{" "}
                    <a href={path(l)}>
                      {t.notFound.home}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </main>
      </body>
    </html>
  );
}
