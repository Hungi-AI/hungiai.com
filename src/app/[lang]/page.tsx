import type { Metadata } from "next";
import { Download, Footer, Header, Phone, Scene, SKILL_COLOURS } from "@/components/Chrome";
import type { Locale } from "@/i18n/types";
import { alternates, dict, legalLinks } from "@/lib/i18n";

/*
  type: software (page-type software, site-kind software)
  deal: hero collage (a phone in place of the desktop window: Hungi is an iPhone app), palette: the client's own
        blue through start.mjs brand (bg #ffffff, surface #eef4ff, ink #14213d, accent #2f62e6; the dealt teal
        clashes with the app's blue icon and screens), type onest (instrument and gabarito have no Vietnamese
        subset), radius round (consumer app), nav nav-centre, footer footer-dark, close close-word, rhythm
        dark-band, buttons arrow, mark: the app icon (the client's logo), ground sky (the app's own sky blue),
        effect none.
  moments: line-carries-colour on #courses (the dark band). liquid-type was dealt too and left out: it needs a
        headline of 2 to 6 words, and the h1s are longer in every language.
  order: hero, lesson, courses, call, plus, faq, review (the last section before the close carries pictures).
  screens (1440x900): hero 1, lesson 1, courses 1, call 1, plus 1, faq 1, review 1, footer.closing 1.
  plus: Plus topic packs open only their first lesson to free learners (app/src/screens/Packs.tsx), so the copy
        never says every lesson is free.
*/

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}/`, languages: alternates("/") } };
}

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

export default async function Home({ params }: Props) {
  const { lang } = await params;
  const t = dict(lang);

  return (
    <>
      <Header locale={lang} rest="/" />
      <main id="top">
        {/* HERO: collage. The words on span-5; the lit frame on span-6 start-7 holds the phone (Home) cut by the
            frame's foot, and one small card over its lower left: a sentence said and scored (the app's own words). */}
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">{t.hero.title}</h1>
                <p className="hero__lead">{t.hero.lead}</p>
                <div className="btn-row">
                  <Download locale={lang} />
                  <a className="btn btn--secondary" href="#lesson">
                    {t.hero.secondary}
                  </a>
                </div>
                <p className="hero__proof">{t.hero.proof}</p>
              </div>
              <div className="hero__art span-6 start-7" role="img" aria-label={t.hero.alt}>
                <div className="ly-piece ly-piece--main phone-piece" aria-hidden="true">
                  <Phone name="home" />
                </div>
                <div className="ly-piece ly-piece--note say-card" aria-hidden="true" data-ly-steps="500">
                  <div className="say-card__head">
                    <span className="say-card__step">
                      <i style={{ background: SKILL_COLOURS[0] }} />
                      {t.hero.card.step}
                    </span>
                    <span className="say-card__ring" data-step data-step-at="3" title={fill(t.hero.card.score, { pct: 86 })}>
                      86<small>/100</small>
                    </span>
                  </div>
                  <p className="say-card__sentence" lang="en" data-step>
                    <span className="w-ok">Nice</span> <span className="w-ok">to</span> <span className="w-fix">meet</span> <span className="w-ok">you.</span>
                  </p>
                  <p className="say-card__heard" data-step>
                    {fill(t.hero.card.heard, { heard: "Nice to meat you" })}
                  </p>
                  <p className="say-card__fix" data-step>
                    <span className="chip">{t.hero.card.fix}</span>
                    <span lang="en">meet</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LESSON: split-text-left. The four steps in order on span-5; the lit frame holds two real screens. */}
        <section className="section" id="lesson" aria-labelledby="lesson-h">
          <div className="wrap">
            <div className="grid fill">
              <div className="span-5 split-col">
                <h2 id="lesson-h">
                  {t.lesson.title} <span className="muted">{t.lesson.titleMore}</span>
                </h2>
                <ol className="steps-list">
                  {t.lesson.steps.map((s, i) => (
                    <li key={s.name}>
                      <span className="steps-list__dot" style={{ background: SKILL_COLOURS[i] }} aria-hidden="true" />
                      <span>
                        <strong>{s.name}.</strong> {s.body}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="split-col__end">{t.lesson.end}</p>
              </div>
              <div className="frame frame--lit frame--fill phones span-6 start-7" role="img" aria-label={t.lesson.alt}>
                <Phone name="lesson" className="phones__a" />
                <Phone name="listen" className="phones__b" />
              </div>
            </div>
          </div>
        </section>

        {/* COURSES: the dark band, with the dealt moment line-carries-colour. */}
        <section className="section ground-inverse" id="courses" aria-labelledby="courses-h" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}'>
          <div className="wrap">
            <div className="grid fill">
              <div className="span-5 split-col">
                <h2 id="courses-h">{t.courses.title}</h2>
                <p className="t-lead desk-lead">{t.courses.lead}</p>
                <ul className="rows course-rows">
                  {t.courses.items.map((c) => (
                    <li key={c.name} className={c.available ? undefined : "is-soon"}>
                      <span className="course-rows__name">{c.name}</span>
                      <span className="course-rows__status">{c.status}</span>
                      <span className="course-rows__level">{c.level}</span>
                    </li>
                  ))}
                </ul>
                <p className="split-col__end">{t.courses.ui}</p>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <Scene name="languages" alt={t.courses.alt} />
              </div>
            </div>
          </div>
        </section>

        {/* PLUS: the page's split. What both plans include said once, then only what Plus adds (kit .checks) and one
            plain line on the free plan; no prices (the app shows them in the buyer's currency). Beside it the app's
            speaking screen in the lit frame: Plus is for talking more. */}
        <section className="section" id="plus" aria-labelledby="plus-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="grid fill">
              <div className="span-5 split-col">
                <h2 id="plus-h">
                  {t.plus.title} <span className="muted">{t.plus.titleMore}</span>
                </h2>
                <p>{t.plus.includes}</p>
                <div className="stack-3">
                  <h3 className="plan-name">
                    {t.plus.plan.name} <span className="plan-name__who">{t.plus.plan.who}</span>
                  </h3>
                  <ul className="checks">
                    {t.plus.plan.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
                <p className="split-col__end">{t.plus.free}</p>
              </div>
              <div className="frame frame--lit frame--fill phones span-6 start-7" role="img" aria-label={t.plus.alt}>
                <Phone name="talk" />
              </div>
            </div>
          </div>
        </section>

        {/* CALL: split-text-left with the drawn scene of a call. */}
        <section className="section" id="call" aria-labelledby="call-h">
          <div className="wrap">
            <div className="grid fill">
              <div className="span-5 split-col">
                <h2 id="call-h">{t.call.title}</h2>
                <p className="t-lead">{t.call.body}</p>
                <ul className="checks">
                  {t.call.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="split-col__end desk-link">
                  <a className="link" href="#plus">
                    {t.call.link}
                  </a>
                </p>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <Scene name="call" alt={t.call.alt} />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ: the page's split (sections-library faq): the heading and a link to support on the left, every
            answer open on the right. */}
        <section className="section" id="faq" aria-labelledby="faq-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 split-col">
                <h2 id="faq-h">
                  {t.faq.title} <span className="muted">{t.faq.titleMore}</span>
                </h2>
                <p>
                  <a className="link" href={legalLinks(lang).support}>
                    {t.footer.support}
                  </a>
                </p>
              </div>
              <div className="faq span-6 start-7">
                {t.faq.items.map((f, i) => (
                  <div key={f.q} className="faq__item">
                    <h3>{f.q}</h3>
                    <p>
                      {f.a}
                      {i === t.faq.items.length - 1 ? (
                        <>
                          {" "}
                          <a className="link" href={legalLinks(lang).deleteAccount}>
                            {t.faq.deleteLink}
                          </a>
                        </>
                      ) : null}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REVIEW: two open cards, each a picture panel under its words. */}
        <section className="section" id="review" aria-labelledby="review-h" style={{ ["--hm" as string]: 2 }}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="review-h">
                {t.review.title} <span className="muted">{t.review.titleMore}</span>
              </h2>
            </div>
            <div className="grid fill review-grid">
              {t.review.cards.map((c, i) => (
                <article key={c.title} className="card card--open span-6">
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <div className="panel">
                    <Scene name={i === 0 ? "lookup" : "play"} alt={c.alt} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={lang} />
    </>
  );
}
