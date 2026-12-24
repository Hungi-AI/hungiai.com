import type { Metadata } from "next";
import { Download, Footer, Header, ListeningCard, Phone } from "@/components/Site";
import type { Locale } from "@/i18n/types";
import { alternates, dict, LOCALES, legalLinks } from "@/lib/i18n";
import { CONTACT_EMAIL, FOUNDER } from "@/lib/site";

/*
  hungiai.com home, the global AI-first design (05/12/2026).
  type: Be Vietnam Pro, the app's own face (app/assets/fonts), 800 for headings, 400 at 19px for reading.
  colour: the app's English world (brand #2457D6, night #1E3FA8, surface #EAF2FF), ink #14213d, the four skill
          colours (say #ff6b5b, hear #2f6bff, read #22c79a, write #ffc93c) and each course's own world colour
          (ja #C8372D, zh #0F7B5F) from GET /v1/worlds.
  one moment of motion: the listening card in the hero (words heard one by one, then the score).
  proof over decoration: real 1.0.4 screens, the app's own words, facts a reviewer can check.
  order: hero, ai (night band), lesson, courses, native, more, plans, about, faq, close.
*/

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}/`, languages: alternates("/") } };
}

const WORLD = ["var(--en)", "var(--ja)", "var(--zh)"] as const;
const SKILL = ["var(--say)", "var(--hear)", "var(--read)", "var(--write)"] as const;

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const t = dict(lang);

  return (
    <>
      <Header locale={lang} rest="/" />
      <main id="top">
        {/* HERO: the claim on the left, the listening card on the right over the real Home screen. */}
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero__grid">
            <div className="hero__text">
              <h1 id="hero-h">{t.hero.title}</h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="row">
                <Download t={t} />
                <a className="btn btn--ghost" href="#ai">
                  {t.nav.ai}
                </a>
              </div>
              <p className="quiet">{t.hero.proof}</p>
            </div>
            <div className="hero__art">
              <Phone name="home" className="hero__phone" eager />
              <ListeningCard t={t} />
            </div>
          </div>
        </section>

        {/* AI: the night band. Four things the model does, beside two real screens. */}
        <section className="band band--night" id="ai" aria-labelledby="ai-h">
          <div className="wrap split">
            <div className="split__text">
              <h2 id="ai-h">{t.ai.title}</h2>
              <p className="lead">{t.ai.lead}</p>
              <ol className="ai-list">
                {t.ai.items.map((it, i) => (
                  <li key={it.name} style={{ ["--c" as string]: SKILL[i] }}>
                    <h3>{it.name}</h3>
                    <p>{it.body}</p>
                  </li>
                ))}
              </ol>
              <p className="quiet quiet--night">{t.ai.device}</p>
            </div>
            <div className="split__art duo">
              <Phone name="speak" alt={t.ai.altSpeak} />
              <Phone name="talk" alt={t.ai.altTalk} className="duo__b" />
            </div>
          </div>
        </section>

        {/* LESSON: the four skills, a real sequence in the app's order and colours. */}
        <section className="band" id="lesson" aria-labelledby="lesson-h">
          <div className="wrap split split--flip">
            <div className="split__art">
              <Phone name="lesson" alt={t.lesson.alt} />
            </div>
            <div className="split__text">
              <h2 id="lesson-h">{t.lesson.title}</h2>
              <p className="lead">{t.lesson.lead}</p>
              <ol className="steps">
                {t.lesson.steps.map((s, i) => (
                  <li key={s.name} style={{ ["--c" as string]: SKILL[i] }}>
                    <span className="steps__n" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3>{s.name}</h3>
                      <p>{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* COURSES: three worlds in their own colours, each with its levels as a ladder. */}
        <section className="band band--sky" id="courses" aria-labelledby="courses-h">
          <div className="wrap">
            <div className="head">
              <h2 id="courses-h">{t.courses.title}</h2>
              <p className="lead">{t.courses.lead}</p>
            </div>
            <ul className="worlds">
              {t.courses.items.map((c, i) => (
                <li key={c.name} className="world" style={{ ["--w" as string]: WORLD[i] }}>
                  <span className="world__glyph" aria-hidden="true" lang={["en", "ja", "zh-Hans"][i]}>
                    {c.glyph}
                  </span>
                  <h3>{c.name}</h3>
                  <p>{c.line}</p>
                  <ol className="ladder">
                    {c.levels.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ol>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* NATIVE: the seven interface languages, each in its own script. */}
        <section className="band" id="languages" aria-labelledby="native-h">
          <div className="wrap native">
            <div className="native__text">
              <h2 id="native-h">{t.native.title}</h2>
              <p className="lead">{t.native.body}</p>
            </div>
            <ul className="native__names">
              {LOCALES.map((l) => {
                const d = dict(l);
                return (
                  <li key={l} lang={d.htmlLang} className={l === lang ? "is-here" : undefined}>
                    {d.languageName}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* MORE: the rest of the app, plainly listed, beside the dictionary and a sound. */}
        <section className="band band--sky" id="more" aria-labelledby="more-h">
          <div className="wrap split">
            <div className="split__text">
              <h2 id="more-h">{t.more.title}</h2>
              <dl className="defs">
                {t.more.items.map((m) => (
                  <div key={m.name}>
                    <dt>{m.name}</dt>
                    <dd>{m.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="split__art duo">
              <Phone name="dict" alt={t.more.altDict} />
              <Phone name="ipa" alt={t.more.altIpa} className="duo__b" />
            </div>
          </div>
        </section>

        {/* PLANS: what is free and the one purchase, no price (the app shows it in the buyer's currency). */}
        <section className="band" id="plans" aria-labelledby="plans-h">
          <div className="wrap">
            <div className="head">
              <h2 id="plans-h">{t.plans.title}</h2>
              <p className="lead">{t.plans.lead}</p>
            </div>
            <div className="plans">
              <div className="plan">
                <h3>{t.plans.free.name}</h3>
                <ul>
                  {t.plans.free.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="plan plan--buy">
                <h3>{t.plans.noAds.name}</h3>
                <ul>
                  {t.plans.noAds.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="quiet">{t.plans.note}</p>
          </div>
        </section>

        {/* ABOUT: who makes Hungi, facts a reviewer can check, and how to reach us. */}
        <section className="band band--sky" id="about" aria-labelledby="about-h">
          <div className="wrap about">
            <div>
              <h2 id="about-h">{t.about.title}</h2>
              <p className="lead">{t.about.body}</p>
              <div className="founder">
                <img src="/images/icon.png" alt="" width={56} height={56} />
                <div>
                  {FOUNDER.name ? (
                    <p className="founder__name">{FOUNDER.name}</p>
                  ) : (
                    <p className="founder__name" data-placeholder="founder">
                      [Founder name]
                    </p>
                  )}
                  <p className="founder__role">
                    {t.about.founderRole}
                    {FOUNDER.linkedin ? (
                      <>
                        {" "}
                        <a href={FOUNDER.linkedin} rel="noopener">
                          LinkedIn
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
              <p>
                {t.about.contact}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            </div>
            <dl className="facts">
              {t.about.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* FAQ: every answer open. */}
        <section className="band" id="faq" aria-labelledby="faq-h">
          <div className="wrap faq">
            <h2 id="faq-h">{t.faq.title}</h2>
            <div className="faq__list">
              {t.faq.items.map((f, i) => (
                <div key={f.q} className="faq__item">
                  <h3>{f.q}</h3>
                  <p>
                    {f.a}
                    {i === t.faq.items.length - 1 ? (
                      <>
                        {" "}
                        <a href={legalLinks(lang).deleteAccount}>{t.faq.deleteLink}</a>
                      </>
                    ) : null}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={lang} />
    </>
  );
}
