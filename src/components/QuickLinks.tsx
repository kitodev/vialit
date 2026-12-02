import type { Lang, Strings } from '../i18n';
import { site } from '../content/site';

/** Red tiles under the hero, like the vialit.at homepage. */
export function QuickLinks({ lang, t }: { lang: Lang; t: Strings }) {
  const items = [
    { href: '#termekek', label: t.nav.products, icon: 'box' },
    { href: '#rolunk', label: t.nav.about, icon: 'info' },
    { href: site.downloadsUrl[lang], label: t.nav.downloads, icon: 'download', external: true },
    { href: '#kapcsolat', label: t.nav.contact, icon: 'mail' },
  ] as const;

  return (
    <div className="quick-links">
      <ul className="quick-links__list">
        {items.map((item) => (
          <li key={item.label}>
            <a
              className="quick-links__tile"
              href={item.href}
              {...('external' in item ? { target: '_blank', rel: 'noopener' } : {})}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {'external' in item && <span className="visually-hidden"> {t.products.newTab}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Icon({ name }: { name: 'box' | 'info' | 'download' | 'mail' }) {
  const paths: Record<typeof name, string> = {
    box: 'M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3ZM5 9.7l6 3.3v6.6l-6-3.3V9.7Zm8 9.9V13l6-3.3v6.6l-6 3.3Z',
    info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-1 4v2h2V8h-2Zm0 4v6h2v-6h-2Z',
    download: 'M11 3h2v9.6l3.3-3.3 1.4 1.4L12 16.4l-5.7-5.7 1.4-1.4 3.3 3.3V3ZM4 19h16v2H4v-2Z',
    mail: 'M3 5h18v14H3V5Zm2 2v.5l7 4.4 7-4.4V7H5Zm14 2.8-7 4.4-7-4.4V17h14V9.8Z',
  };
  return (
    <svg className="quick-links__icon" viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={paths[name]} />
    </svg>
  );
}
