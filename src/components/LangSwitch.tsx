import { useEffect, useRef, useState } from 'react';
import { languages, langLabel, langPath, type Lang } from '../i18n';
import { Flag } from './Flag';

/** Dropdown language picker: shows the current language, lists all three. */
export function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`lang-switch${open ? ' is-open' : ''}`} ref={ref}>
      <button
        type="button"
        className="lang-switch__button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${label}: ${langLabel[lang].name}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag lang={lang} />
        <span>{langLabel[lang].short}</span>
        <svg className="lang-switch__caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true" focusable="false">
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
      <ul id="lang-menu" className="lang-switch__menu" hidden={!open}>
        {languages.map((l) => (
          <li key={l}>
            <a
              className="lang-switch__option"
              href={langPath[l]}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? 'true' : undefined}
            >
              <Flag lang={l} />
              <span className="lang-switch__code">{langLabel[l].short}</span>
              <span className="lang-switch__name">{langLabel[l].name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
