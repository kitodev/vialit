import type { Lang } from '../i18n';

/** Small inline SVG flags for the language switcher (no image requests). */
export function Flag({ lang }: { lang: Lang }) {
  const common = { className: 'flag', width: 28, height: 19, 'aria-hidden': true, focusable: false } as const;

  if (lang === 'ro') {
    return (
      <svg {...common} viewBox="0 0 3 2" preserveAspectRatio="none">
        <rect width="1" height="2" fill="#002B7F" />
        <rect x="1" width="1" height="2" fill="#FCD116" />
        <rect x="2" width="1" height="2" fill="#CE1126" />
      </svg>
    );
  }

  if (lang === 'hu') {
    return (
      <svg {...common} viewBox="0 0 6 3" preserveAspectRatio="none">
        <rect width="6" height="1" fill="#CE2939" />
        <rect y="1" width="6" height="1" fill="#FFFFFF" />
        <rect y="2" width="6" height="1" fill="#477050" />
      </svg>
    );
  }

  // United Kingdom
  return (
    <svg {...common} viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice">
      <clipPath id="flag-uk-clip">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-uk-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
