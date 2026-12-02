import type { Strings } from '../i18n';

export function Hero({ t }: { t: Strings }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__stripes" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="hero__kicker">{t.hero.kicker}</p>
        <h1 id="hero-title" className="hero__title">
          {t.hero.titleLead}
          <br />
          <span className="hero__accent">{t.hero.titleAccent}</span>
          <br />
          {t.hero.titleTail}
        </h1>
        <p className="hero__text">{t.hero.text}</p>
        <a className="btn btn--primary" href="#termekek">
          {t.hero.cta}
        </a>
      </div>
    </section>
  );
}
