import type { Lang, Strings } from '../i18n';
import { products } from '../content/products';

export function Products({ lang, t }: { lang: Lang; t: Strings }) {
  return (
    <section id="termekek" className="section section--grey products" aria-labelledby="products-title">
      <div className="container">
        <h2 id="products-title" className="section__title">
          {t.products.heading}
        </h2>
        <p className="section__intro">{t.products.intro}</p>

        <ul className="product-grid">
          {products.map((p) => (
            <li key={p.slug}>
              <article className="product-card" id={`termek-${p.slug}`} aria-labelledby={`${p.slug}-title`}>
                <div className="product-card__media">
                  <div className="product-card__placeholder" aria-hidden="true">
                    <span>{p.name}</span>
                  </div>
                  {p.image && (
                    <img
                      className={p.imageFit === 'contain' ? 'is-contain' : undefined}
                      src={p.image}
                      alt={p.name}
                      width={640}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.hidden = true;
                      }}
                    />
                  )}
                </div>
                <div className="product-card__body">
                  <p className="product-card__category">{p.category[lang]}</p>
                  <h3 id={`${p.slug}-title`} className="product-card__title">
                    {p.name}
                  </h3>
                  <p className="product-card__text">{p.description[lang]}</p>
                  <a className="product-card__link" href={p.url} target="_blank" rel="noopener">
                    {t.products.more}
                    <span className="visually-hidden">
                      : {p.name} {t.products.newTab}
                    </span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
