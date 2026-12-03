import type { Metadata } from "next";
import { Footer, Header, Scene, SKILL_COLOURS, SkillBand, StoreButtons } from "@/components/Chrome";
import { Inline } from "@/components/Inline";
import type { Feature, Locale } from "@/i18n/types";
import { alternates, dict, isLocale, path } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = dict(lang);
  return {
    title: { absolute: t.meta.title },
    description: t.meta.description,
    alternates: { canonical: path(lang), languages: alternates("/") },
    openGraph: { title: t.meta.title, description: t.meta.description, url: path(lang) },
  };
}

/** One part of the page: words on one side, its drawn scene on the other; `flip` puts the scene first. */
function Part({ id, f, scene, flip, colour }: { id: string; f: Feature; scene: string; flip?: boolean; colour: string }) {
  return (
    <section className={`part${flip ? " part--flip" : ""}`} id={id} aria-labelledby={`${id}-h`} style={{ "--part": colour } as React.CSSProperties}>
      <div className="wrap part__grid">
        <div className="part__words">
          <h2 id={`${id}-h`}>{f.title}</h2>
          <p className="lead">{f.body}</p>
          <ul className="ticks">
            {f.points.map((p, i) => (
              <li key={i}>
                <Inline text={p} />
              </li>
            ))}
          </ul>
        </div>
        <figure className="part__art">
          <Scene name={scene} alt={f.alt} />
        </figure>
      </div>
    </section>
  );
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = dict(locale);

  return (
    <>
      <Header locale={locale} rest="/" />
      <main id="main">
        <section className="hero" aria-labelledby="hero-h">
          <div className="wrap hero__grid">
            <div className="hero__words">
              <p className="hero__name">Hungi AI</p>
              <h1 id="hero-h">{t.hero.title}</h1>
              <p className="hero__method">{t.hero.method}</p>
              <p className="lead">{t.hero.lead}</p>
              <StoreButtons locale={locale} />
            </div>
            <figure className="hero__art">
              <Scene name="hero" alt={t.hero.alt} eager sizes="(min-width: 960px) 55vw, 100vw" />
              <SkillBand className="hero__band" />
            </figure>
          </div>
        </section>

        <section className="langs-now" id="languages" aria-labelledby="languages-h">
          <div className="wrap langs-now__grid">
            <div>
              <h2 id="languages-h">{t.languages.title}</h2>
              <p className="lead">{t.languages.body}</p>
              <ul className="courses">
                {t.languages.items.map((c, i) => (
                  <li key={c.name} className={c.available ? "" : "course--soon"} style={{ "--dot": SKILL_COLOURS[i] } as React.CSSProperties}>
                    <span className="course__name">{c.name}</span>
                    <span className="course__level">{c.level}</span>
                    <span className="course__status">{c.status}</span>
                  </li>
                ))}
              </ul>
              <p className="note">{t.languages.ui}</p>
            </div>
            <figure className="part__art">
              <Scene name="languages" alt={t.languages.alt} />
            </figure>
          </div>
        </section>

        <section className="skills" id="lesson" aria-labelledby="skills-h">
          <div className="wrap">
            <div className="skills__head">
              <h2 id="skills-h">{t.skills.title}</h2>
              <p className="lead">{t.skills.body}</p>
            </div>
            <ol className="steps">
              {t.skills.items.map((s, i) => (
                <li key={s.name} style={{ "--step": SKILL_COLOURS[i] } as React.CSSProperties}>
                  <span className="steps__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
            <figure className="skills__art">
              <Scene name="four-skills" alt={t.skills.alt} sizes="(min-width: 960px) 960px, 100vw" />
            </figure>
            <p className="skills__end">{t.skills.end}</p>
          </div>
        </section>

        <Part id="japanese" f={t.japanese} scene="japanese" colour="var(--hear)" />
        <Part id="call" f={t.call} scene="call" flip colour="var(--say)" />
        <Part id="lookup" f={t.lookup} scene="lookup" colour="var(--read)" />
        <Part id="play" f={t.play} scene="play" flip colour="var(--write)" />

        <section className="part path" id="path" aria-labelledby="path-h">
          <div className="wrap part__grid">
            <div className="part__words">
              <h2 id="path-h">{t.path.title}</h2>
              <p className="lead">{t.path.body}</p>
              <ol className="stages" aria-label={t.path.title}>
                {t.path.stages.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
              <ul className="ticks">
                {t.path.points.map((p, i) => (
                  <li key={i}>
                    <Inline text={p} />
                  </li>
                ))}
              </ul>
              <h3 className="packs__h">{t.path.packsTitle}</h3>
              <ul className="packs">
                {t.path.packs.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <figure className="part__art">
              <Scene name="roadmap" alt={t.path.alt} />
            </figure>
          </div>
        </section>

        <section className="plus" id="plus" aria-labelledby="plus-h">
          <div className="wrap">
            <h2 id="plus-h">{t.plus.title}</h2>
            <p className="lead">{t.plus.body}</p>
            <div className="plans">
              {t.plus.plans.map((p, i) => (
                <div key={p.name} className={`plan${i === 1 ? " plan--plus" : ""}`}>
                  <h3>{p.name}</h3>
                  <ul className="ticks">
                    {p.lines.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="note">{t.plus.note}</p>
          </div>
        </section>

        <section className="get" id="download" aria-labelledby="get-h">
          <div className="wrap get__grid">
            <img className="get__hungi" src="/images/scenes/hungi-hello.webp" alt="" width={300} height={300} loading="lazy" />
            <div>
              <h2 id="get-h">{t.download.title}</h2>
              <p className="lead">{t.download.body}</p>
              <StoreButtons locale={locale} />
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
