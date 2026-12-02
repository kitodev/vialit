import { useState } from 'react';
import { langPath, type Lang, type Strings } from '../i18n';
import { site } from '../content/site';
import { Logo } from './Logo';

export function Header({ lang, t }: { lang: Lang; t: Strings }) {
  const [open, setOpen] = useState(false);
  const otherLang: Lang = lang === 'hu' ? 'en' : 'hu';
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__brand" href={langPath[lang]} aria-label={site.brandName}>
          <Logo />
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">{open ? t.nav.close : t.nav.menu}</span>
          <span className="nav-toggle__bar" aria-hidden="true" />
        </button>

        <nav id="main-nav" className={`main-nav${open ? ' is-open' : ''}`} aria-label={t.nav.label}>
          <ul className="main-nav__list">
            <li>
              <a href="#rolunk" onClick={close}>{t.nav.about}</a>
            </li>
            <li>
              <a href="#termekek" onClick={close}>{t.nav.products}</a>
            </li>
            <li>
              <a href={site.downloadsUrl[lang]} target="_blank" rel="noopener">
                {t.nav.downloads}
                <span className="visually-hidden"> {t.products.newTab}</span>
              </a>
            </li>
            <li>
              <a href="#kapcsolat" onClick={close}>{t.nav.contact}</a>
            </li>
          </ul>
          <a
            className="lang-switch"
            href={langPath[otherLang]}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={t.langSwitch.other}
          >
            {t.langSwitch.otherShort}
          </a>
        </nav>
      </div>
    </header>
  );
}
