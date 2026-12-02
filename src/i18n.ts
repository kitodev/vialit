export type Lang = 'ro' | 'hu' | 'en';

export const languages: Lang[] = ['ro', 'hu', 'en'];

/** Default language. Romanian lives at "/", Hungarian at "/hu/", English at "/en/". */
export const defaultLang: Lang = 'ro';

export const langPath: Record<Lang, string> = { ro: '/', hu: '/hu/', en: '/en/' };

/** Names shown in the language switcher, each in its own language. */
export const langLabel: Record<Lang, { name: string; short: string }> = {
  ro: { name: 'Română', short: 'RO' },
  hu: { name: 'Magyar', short: 'HU' },
  en: { name: 'English', short: 'EN' },
};

export function langFromPath(pathname: string): Lang {
  if (pathname.startsWith('/en')) return 'en';
  if (pathname.startsWith('/hu')) return 'hu';
  return defaultLang;
}

export interface Strings {
  meta: { title: string; description: string; locale: string };
  skipLink: string;
  nav: { label: string; about: string; products: string; downloads: string; contact: string; menu: string; close: string };
  langSwitch: { label: string };
  hero: { kicker: string; titleLead: string; titleAccent: string; titleTail: string; text: string; cta: string };
  about: { heading: string; paragraphs: string[]; facts: { value: string; label: string }[] };
  products: { heading: string; intro: string; more: string; newTab: string };
  contact: {
    heading: string;
    intro: string;
    phone: string;
    email: string;
    address: string;
    form: { name: string; email: string; message: string; consent: string; submit: string; sent: string; mapTitle: string };
  };
  footer: { rights: string; imprint: string; privacy: string; downloads: string };
}

export const strings: Record<Lang, Strings> = {
  ro: {
    meta: {
      title: 'Asfalt reactiv Vialit și produse pentru întreținerea drumurilor în Ungaria',
      description:
        'Viacore, Rephalt, Refug, Stradafix și alte produse Vialit pentru repararea gropilor, etanșarea rosturilor și reabilitarea asfaltului. Solicitați o ofertă!',
      locale: 'ro_RO',
    },
    skipLink: 'Salt la conținut',
    nav: { label: 'Meniu principal', about: 'Despre noi', products: 'Produse', downloads: 'Descărcări', contact: 'Contact', menu: 'Meniu', close: 'Închide meniul' },
    langSwitch: { label: 'Limbă' },
    hero: {
      kicker: 'Know-how în întreținerea drumurilor din 1928',
      titleLead: 'Reparații rutiere durabile',
      titleAccent: 'cu asfalt reactiv',
      titleTail: 'pe tot parcursul anului',
      text: 'Repararea gropilor, etanșarea rosturilor și reabilitarea asfaltului – rapid, cu închideri scurte ale traficului și materiale ecologice.',
      cta: 'Produsele noastre',
    },
    about: {
      heading: 'Despre noi',
      // TODO: replace with the client's own text.
      paragraphs: [
        'Distribuim produsele Vialit în Ungaria. Ajutăm autoritățile locale, administratorii de drumuri, constructorii și clienții privați să găsească soluția potrivită, de la repararea gropilor și etanșarea rosturilor până la reabilitarea suprafețelor întregi.',
        'Producătorul austriac Vialit Asphalt dezvoltă de zeci de ani materiale pentru întreținerea drumurilor. Produsele sale reactive nu conțin solvenți, se aplică la rece și necesită doar închideri scurte ale traficului.',
      ],
      facts: [
        { value: '1928', label: 'din acest an în întreținerea drumurilor' },
        { value: '10', label: 'produse într-un singur loc' },
        { value: '0–40 °C', label: 'temperatura de aplicare (Viacore®)' },
      ],
    },
    products: {
      heading: 'Produse',
      intro: 'Asfalturi reactive, materiale pentru etanșarea rosturilor și produse speciale pentru orice lucrare de întreținere a drumurilor.',
      more: 'Detalii',
      newTab: '(se deschide într-o filă nouă)',
    },
    contact: {
      heading: 'Contact',
      intro: 'Aveți o întrebare sau doriți o ofertă? Scrieți-ne și vă vom răspunde în curând.',
      phone: 'Telefon',
      email: 'E-mail',
      address: 'Adresă',
      form: {
        name: 'Nume',
        email: 'Adresă de e-mail',
        message: 'Mesaj',
        consent: 'Accept politica de confidențialitate.',
        submit: 'Trimite mesajul',
        sent: 'Vă mulțumim, am primit mesajul dumneavoastră!',
        mapTitle: 'Hartă',
      },
    },
    footer: { rights: 'Toate drepturile rezervate.', imprint: 'Informații legale', privacy: 'Politica de confidențialitate', downloads: 'Descărcări' },
  },
  hu: {
    meta: {
      title: 'Vialit reaktív aszfalt és útfenntartási termékek Magyarországon',
      description:
        'Viacore, Rephalt, Refug, Sztráda fix és további Vialit termékek kátyúzáshoz, hézagkiöntéshez és aszfaltfelújításhoz. Kérjen ajánlatot!',
      locale: 'hu_HU',
    },
    skipLink: 'Ugrás a tartalomra',
    nav: { label: 'Főmenü', about: 'Rólunk', products: 'Termékek', downloads: 'Letöltések', contact: 'Kapcsolat', menu: 'Menü', close: 'Menü bezárása' },
    langSwitch: { label: 'Nyelv' },
    hero: {
      kicker: 'Útfenntartás 1928 óta bevált technológiával',
      titleLead: 'Tartós útjavítás',
      titleAccent: 'reaktív aszfalttal',
      titleTail: 'egész évben',
      text: 'Kátyúzás, hézagkiöntés és aszfaltfelújítás gyorsan, kevés lezárással és környezetbarát anyagokkal.',
      cta: 'Termékeink',
    },
    about: {
      heading: 'Rólunk',
      // TODO: replace with the client's own text.
      paragraphs: [
        'A Vialit termékeit forgalmazzuk Magyarországon. Önkormányzatoknak, útkezelőknek, kivitelezőknek és magánmegrendelőknek segítünk megtalálni a megfelelő megoldást a kátyúzástól a hézagkiöntésen át a teljes felület felfrissítéséig.',
        'Az osztrák Vialit Asphalt évtizedek óta fejleszt útfenntartási anyagokat. Reaktív termékei oldószermentesek, hidegen bedolgozhatók, és rövid lezárással alkalmazhatók.',
      ],
      facts: [
        { value: '1928', label: 'óta az útfenntartásban' },
        { value: '10', label: 'termék egy helyen' },
        { value: '0–40 °C', label: 'bedolgozási hőmérséklet (Viacore®)' },
      ],
    },
    products: {
      heading: 'Termékek',
      intro: 'Reaktív aszfaltok, hézagkiöntők és speciális termékek minden útfenntartási feladatra.',
      more: 'Részletek',
      newTab: '(új lapon nyílik meg)',
    },
    contact: {
      heading: 'Kapcsolat',
      intro: 'Kérdése van, vagy ajánlatot kérne? Írjon nekünk, és hamarosan válaszolunk.',
      phone: 'Telefon',
      email: 'E-mail',
      address: 'Cím',
      form: {
        name: 'Név',
        email: 'E-mail cím',
        message: 'Üzenet',
        consent: 'Elfogadom az adatvédelmi tájékoztatót.',
        submit: 'Üzenet küldése',
        sent: 'Köszönjük, üzenetét megkaptuk!',
        mapTitle: 'Térkép',
      },
    },
    footer: { rights: 'Minden jog fenntartva.', imprint: 'Impresszum', privacy: 'Adatvédelem', downloads: 'Letöltések' },
  },
  en: {
    meta: {
      title: 'Vialit reactive asphalt and road maintenance products in Hungary',
      description:
        'Viacore, Rephalt, Refug, Stradafix and more Vialit products for pothole repair, joint sealing and asphalt renewal. Request a quote!',
      locale: 'en_GB',
    },
    skipLink: 'Skip to content',
    nav: { label: 'Main menu', about: 'About us', products: 'Products', downloads: 'Downloads', contact: 'Contact', menu: 'Menu', close: 'Close menu' },
    langSwitch: { label: 'Language' },
    hero: {
      kicker: 'Road maintenance know-how since 1928',
      titleLead: 'Lasting road repairs',
      titleAccent: 'with reactive asphalt',
      titleTail: 'all year round',
      text: 'Pothole repair, joint sealing and asphalt renewal - fast, with short closures and environmentally friendly materials.',
      cta: 'Our products',
    },
    about: {
      heading: 'About us',
      // TODO: replace with the client's own text.
      paragraphs: [
        'We distribute Vialit products in Hungary. We help municipalities, road operators, contractors and private clients find the right solution, from pothole repair and joint sealing to renewing entire surfaces.',
        'Austrian manufacturer Vialit Asphalt has been developing road maintenance materials for decades. Its reactive products are solvent-free, applied cold and need only short closures.',
      ],
      facts: [
        { value: '1928', label: 'in road maintenance since' },
        { value: '10', label: 'products in one place' },
        { value: '0–40 °C', label: 'laying temperature (Viacore®)' },
      ],
    },
    products: {
      heading: 'Products',
      intro: 'Reactive asphalts, joint sealants and special products for every road maintenance task.',
      more: 'Details',
      newTab: '(opens in a new tab)',
    },
    contact: {
      heading: 'Contact',
      intro: 'Have a question or need a quote? Write to us and we will get back to you shortly.',
      phone: 'Phone',
      email: 'E-mail',
      address: 'Address',
      form: {
        name: 'Name',
        email: 'E-mail address',
        message: 'Message',
        consent: 'I accept the privacy policy.',
        submit: 'Send message',
        sent: 'Thank you, we have received your message!',
        mapTitle: 'Map',
      },
    },
    footer: { rights: 'All rights reserved.', imprint: 'Imprint', privacy: 'Privacy policy', downloads: 'Downloads' },
  },
};
