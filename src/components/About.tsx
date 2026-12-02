import type { Strings } from '../i18n';

export function About({ t }: { t: Strings }) {
  return (
    <section id="rolunk" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div>
          <h2 id="about-title" className="section__title">
            {t.about.heading}
          </h2>
          {t.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          {t.about.facts.map((f) => (
            <div className="facts__item" key={f.label}>
              <dt className="facts__label">{f.label}</dt>
              <dd className="facts__value">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
