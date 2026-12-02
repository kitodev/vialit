import { defaultLang, languages, langPath, strings, type Lang } from './i18n';
import { site } from './content/site';
import { products } from './content/products';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const abs = (lang: Lang) => `${site.url}${langPath[lang]}`;

/** Builds the <head> tags for one language version (used at build time by the prerender script). */
export function renderHead(lang: Lang): string {
  const t = strings[lang].meta;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#organization`,
        name: site.brandName,
        url: site.url,
        email: site.email,
        telephone: site.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: site.address.street,
          postalCode: site.address.postalCode,
          addressLocality: site.address.city,
          addressCountry: site.address.country,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${abs(lang)}#webpage`,
        url: abs(lang),
        name: t.title,
        description: t.description,
        inLanguage: lang,
        publisher: { '@id': `${site.url}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: strings[lang].products.heading,
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            description: p.description[lang],
            brand: { '@type': 'Brand', name: 'Vialit' },
            url: `${abs(lang)}#termek-${p.slug}`,
          },
        })),
      },
    ],
  };

  const alternates = languages
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l)}" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${abs(defaultLang)}" />`)
    .join('\n    ');

  return `<title>${esc(t.title)}</title>
    <meta name="description" content="${esc(t.description)}" />
    <link rel="canonical" href="${abs(lang)}" />
    ${alternates}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(site.brandName)}" />
    <meta property="og:title" content="${esc(t.title)}" />
    <meta property="og:description" content="${esc(t.description)}" />
    <meta property="og:url" content="${abs(lang)}" />
    <meta property="og:locale" content="${t.locale}" />
    <meta property="og:image" content="${site.url}/og-image.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
}

export function renderSitemap(): string {
  const urls = languages
    .map((l) => {
      const links = languages
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${abs(a)}" />`)
        .join('\n');
      return `  <url>\n    <loc>${abs(l)}</loc>\n${links}\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

export function renderRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`;
}
