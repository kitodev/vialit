import type { Lang, Strings } from '../i18n';
import { site } from '../content/site';

export function Footer({ lang, t }: { lang: Lang; t: Strings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <a className="site-footer__brand" href="#" aria-label={site.brandName}>
          <img src="/logo-light.svg" alt={site.brandName} width={112} height={24} decoding="async" />
        </a>
        <ul className="site-footer__links">
            <li>
              <a href={site.legal.imprint[lang]}>{t.footer.imprint}</a>
            </li>
            <li>
              <a href={site.legal.privacy[lang]}>{t.footer.privacy}</a>
            </li>
            <li>
              <a href={site.downloadsUrl[lang]} target="_blank" rel="noopener">
                {t.footer.downloads}
              </a>
            </li>
          </ul>
        <p className="site-footer__copy">
          <small>
            © {year} {site.brandName}. {t.footer.rights}
          </small>
        </p>
      </div>
    </footer>
  );
}
