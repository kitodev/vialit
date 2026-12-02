/**
 * Site-wide settings. Replace every value marked TODO before going live.
 */
export const site = {
  /** TODO: the client's company name, shown in the header, footer and SEO data. */
  brandName: 'Vialit',
  /** TODO: the production domain, without a trailing slash. Used for canonical URLs, hreflang and sitemap. */
  url: 'https://www.example.hu',
  /** TODO: contact details. */
  email: 'info@example.hu',
  phone: '+36 1 234 5678',
  address: {
    street: 'Példa utca 1.',
    postalCode: '1234',
    city: 'Budapest',
    country: 'HU',
  },
  /**
   * TODO (optional): a form backend endpoint (e.g. Formspree). When empty,
   * the contact form opens the visitor's e-mail client with the message filled in.
   */
  formEndpoint: '',
  /** TODO (optional): Google Maps embed URL ("Share → Embed a map"). Empty = no map. */
  mapEmbedUrl: '',
  /** TODO: links to the imprint and privacy policy pages or PDFs. */
  legal: {
    imprint: { ro: '#', hu: '#', en: '#' },
    privacy: { ro: '#', hu: '#', en: '#' },
  },
  /** The Downloads menu item leads to the original Vialit downloads page. */
  downloadsUrl: {
    ro: 'https://vialit.at/en/downloads/',
    hu: 'https://vialit.at/downloads/',
    en: 'https://vialit.at/en/downloads/',
  },
} as const;
