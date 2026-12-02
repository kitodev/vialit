import type { Lang } from '../i18n';

export interface Product {
  slug: string;
  name: string;
  /** Short category label shown above the name. */
  category: Record<Lang, string>;
  description: Record<Lang, string>;
  /** Product page on vialit.at (opens in a new tab). */
  url: string;
  /**
   * Optional image in /public/images/products/. The photos are downloaded from vialit.at by
   * scripts/download-images.mjs (list in scripts/product-images.json).
   */
  image?: string;
  /** 'contain' for packshots on a white background; default 'cover' for photos. */
  imageFit?: 'cover' | 'contain';
}

const base = 'https://vialit.at/en/products';

export const products: Product[] = [
  {
    slug: 'viacore',
    name: 'Viacore®',
    category: { ro: 'Asfalt reactiv', hu: 'Reaktív aszfalt', en: 'Reactive asphalt' },
    description: {
      ro: 'Asfalt reactiv care se poate aplica la temperaturi foarte scăzute (0–40 °C), deci pe tot parcursul anului, pentru repararea gropilor, închiderea șanțurilor, nivelare și reabilitarea zonei din jurul capacelor de cămin.',
      hu: 'Rendkívül alacsony hőmérsékleten (0–40 °C) bedolgozható reaktív aszfalt, így egész évben használható kátyúzásra, árokzárásra, szintkiegyenlítésre és aknafedlapok környezetének javítására.',
      en: 'Ultra-low-temperature reactive asphalt that can be laid at 0–40 °C, all year round, for pothole repair, trench closure, levelling and manhole rehabilitation.',
    },
    url: `${base}/viacore/`,
    image: '/images/products/viacore.webp',
  },
  {
    slug: 'rephalt',
    name: 'Rephalt®',
    category: { ro: 'Asfalt reactiv', hu: 'Reaktív aszfalt', en: 'Reactive asphalt' },
    description: {
      ro: 'Asfalt de reparații ecologic pentru reparații durabile pe suprafețe mici și pentru gropi, aplicat manual sau mecanizat.',
      hu: 'Környezetbarát javítóaszfalt tartós, kis felületű javításokhoz és kátyúzáshoz, kézi vagy gépi bedolgozással.',
      en: 'Environmentally friendly repair asphalt for lasting small-area repairs and potholes, applied by hand or by machine.',
    },
    url: `${base}/rephalt/`,
    image: '/images/products/rephalt.jpg',
  },
  {
    slug: 'reaktiv-primer',
    name: 'Reaktiv Primer',
    category: { ro: 'Produs reactiv', hu: 'Reaktív termék', en: 'Reactive product' },
    description: {
      ro: 'Promotor de aderență fără solvenți, gata de utilizare, pentru asfalt și beton. Se aplică cu pensula sau prin pulverizare, iar stratul următor se poate aplica imediat; se folosește de obicei înainte de Rephalt® sau Refug®.',
      hu: 'Oldószermentes, használatra kész tapadásjavító aszfalthoz és betonhoz. Ecsettel vagy szórással felhordható, a következő réteg azonnal ráhordható; jellemzően Rephalt® vagy Refug® előtt alkalmazzák.',
      en: 'Solvent-free, ready-to-use adhesion promoter for asphalt and concrete. Brush or spray it on and apply the next layer straight away; typically used before Rephalt® or Refug®.',
    },
    url: `${base}/reaktiv-primer/`,
    image: '/images/products/reaktiv-primer.png',
    imageFit: 'contain',
  },
  {
    slug: 'refug-100',
    name: 'Refug® 100',
    category: { ro: 'Produs reactiv', hu: 'Reaktív termék', en: 'Reactive product' },
    description: {
      ro: 'Material de etanșare a rosturilor, aplicat la rece și modificat cu polimeri, pentru rosturi, fisuri și îmbinări pe suprafețe cu orice nivel de trafic, la interior și la exterior. Se întărește rapid, astfel încât închiderile sunt scurte.',
      hu: 'Hidegen bedolgozható, polimermodifikált hézagkiöntő hézagok, repedések és varratok kitöltésére, bármely forgalmi terhelésű felületen, kültéren és beltéren. Gyorsan köt, így rövid a lezárás ideje.',
      en: 'Cold-applied, polymer-modified joint sealant for joints, cracks and seams on traffic areas of any load class, indoors and out. Its fast cure keeps closures short.',
    },
    url: `${base}/refug-100/`,
    image: '/images/products/refug-100.jpg',
  },
  {
    slug: 'refug-2k',
    name: 'Refug® 2K',
    category: { ro: 'Produs reactiv', hu: 'Reaktív termék', en: 'Reactive product' },
    description: {
      ro: 'Material bicomponent pentru etanșarea rosturilor, livrat în ambalaje de 5 kg.',
      hu: 'Kétkomponensű hézagkiöntő anyag, 5 kg-os kiszerelésben.',
      en: 'Two-component joint sealant, supplied in 5 kg containers.',
    },
    url: `${base}/refug2k-fugenverguss/`,
    image: '/images/products/refug-2k.webp',
  },
  {
    slug: 'anti-rattle-pads',
    name: 'Anti-Rattle Pads',
    category: { ro: 'Produs special', hu: 'Speciális termék', en: 'Special product' },
    description: {
      ro: 'Pernițe care opresc zgomotul elementelor montate în carosabil, cum ar fi capacele de cămin.',
      hu: 'Párnák, amelyek megszüntetik az úttestbe épített szerelvények, például aknafedlapok zörgését.',
      en: 'Pads that stop road fittings such as manhole covers from rattling.',
    },
    url: `${base}/anti-klapper-pads/`,
    image: '/images/products/anti-rattle-pads.jpg',
  },
  {
    slug: 'dosenasphalt',
    name: 'Dosenasphalt',
    category: { ro: 'Produs special', hu: 'Speciális termék', en: 'Special product' },
    description: {
      ro: 'Mortar pentru repararea asfaltului, aplicat la rece, ușor de folosit, din nisip și emulsie bituminoasă modificată cu polimeri. Repară adâncituri mici, denivelări și fisuri mai late, până la 15 mm grosime, fără compactare.',
      hu: 'Hidegen, saját kezűleg bedolgozható aszfaltjavító habarcs homokból és polimermodifikált bitumenemulzióból. Kisebb mélyedések, egyenetlenségek és szélesebb repedések javítására 15 mm rétegvastagságig, tömörítés nélkül.',
      en: 'Cold-applied DIY asphalt repair mortar made from sand and polymer-modified bitumen emulsion. Fixes small depressions, uneven areas and wide cracks up to 15 mm thick, with no compaction needed.',
    },
    url: `${base}/vialit-dosenasphalt/`,
    image: '/images/products/dosenasphalt.jpg',
  },
  {
    slug: 'stradafix',
    name: 'Sztráda fix (Stradafix®)',
    category: { ro: 'Produs special', hu: 'Speciális termék', en: 'Special product' },
    description: {
      ro: 'Regenerator de asfalt fără solvenți, aplicat la rece: împrospătează asfaltul uzat, îi uniformizează culoarea și sigilează fisurile fine. Ideal pentru parcări și alei de acces.',
      hu: 'Oldószermentes, hidegen felhordható aszfaltregeneráló: felfrissíti a kopott aszfaltot, egységesíti a színét, és lezárja a hajszálrepedéseket. Parkolókhoz és kocsibejárókhoz ideális.',
      en: 'Solvent-free, cold-applied asphalt regenerator that restores worn asphalt, evens out its colour and seals fine cracks. Ideal for car parks and driveways.',
    },
    url: `${base}/stradafix-asphaltregenerierung/`,
    image: '/images/products/stradafix.jpg',
  },
  {
    slug: 'stradakol',
    name: 'Stradakol',
    category: { ro: 'Produs special', hu: 'Speciális termék', en: 'Special product' },
    description: {
      ro: 'Strat de acoperire colorat, fără solvenți, aplicat la rece și rezistent la UV, pentru împrospătarea suprafețelor asfaltice la interior și la exterior, disponibil în nouă culori.',
      hu: 'Oldószermentes, hidegen felhordható, UV-álló színes bevonat aszfaltfelületek felfrissítésére, kültéren és beltéren, kilenc színben.',
      en: 'Solvent-free, cold-applied, UV-resistant colour coating that refreshes asphalt surfaces indoors and out, available in nine colours.',
    },
    url: `${base}/stradakol/`,
    image: '/images/products/stradakol.jpg',
  },
  {
    slug: 'stradalan',
    name: 'Stradalan',
    category: { ro: 'Produs special', hu: 'Speciális termék', en: 'Special product' },
    // TODO: the Stradalan description is missing - ask the client for the text.
    description: {
      ro: 'Descrierea produsului va fi disponibilă în curând. Contactați-ne pentru detalii.',
      hu: 'A termékleírás hamarosan elérhető. Érdeklődjön elérhetőségeinken.',
      en: 'Product description coming soon. Please contact us for details.',
    },
    url: `${base}/`,
  },
];
