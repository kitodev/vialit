import { strings, type Lang } from './i18n';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickLinks } from './components/QuickLinks';
import { About } from './components/About';
import { Products } from './components/Products';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App({ lang }: { lang: Lang }) {
  const t = strings[lang];
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skipLink}
      </a>
      <Header lang={lang} t={t} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} />
        <QuickLinks lang={lang} t={t} />
        <About t={t} />
        <Products lang={lang} t={t} />
        <Contact t={t} />
      </main>
      <Footer lang={lang} t={t} />
    </>
  );
}
