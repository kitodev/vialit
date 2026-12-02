# Vialit landing page

Egyoldalas, háromnyelvű (román `/` – alapértelmezett, magyar `/hu/`, angol `/en/`) landing page React + TypeScript + Vite alapon.
A build minden nyelvhez kész, előre renderelt HTML-t készít (SEO), amelyet a React a böngészőben hidratál.

## Indítás

```bash
npm install
npm run dev      # fejlesztői szerver: http://localhost:5173 (magyar: /hu/, angol: /en/)
npm run build    # éles build a dist/ mappába
npm run preview  # a build kipróbálása
```

A `dist/` mappa tartalma bármilyen statikus tárhelyre feltölthető (Netlify, Vercel, cPanel stb.).

## Mit kell kitölteni élesítés előtt (TODO)

| Fájl | Mit |
| --- | --- |
| `src/content/site.ts` | cégnév, domain, telefon, e-mail, cím, impresszum/adatvédelem linkek, opcionálisan űrlap-végpont és térkép |
| `src/i18n.ts` | Rólunk szöveg (román, magyar és angol), szükség esetén a többi szöveg |
| `src/content/products.ts` | Stradalan leírása; termékképek (`image: '/images/products/<slug>.webp'`) |
| `src/components/Logo.tsx` | a valódi logó (`public/logo.svg`) |
| `public/og-image.jpg` | 1200×630 px megosztási kép (Facebook, LinkedIn) |
| `src/styles/global.css` (`.hero`) | opcionálisan háttérfotó a nyitó szekcióhoz |

## Felépítés

```
src/
  App.tsx              oldal összeállítása
  main.tsx             kliens belépési pont (hidratálás)
  entry-server.tsx     build idejű renderelés
  seo.ts               title, meta, canonical, hreflang, Open Graph, JSON-LD, sitemap, robots
  i18n.ts              román, magyar és angol szövegek
  content/             cégadatok és termékek
  components/          Header, Hero, QuickLinks, About, Products, Contact, Footer
  styles/tokens.css    a vialit.at színei, betűi, méretei
  styles/global.css    stílusok
scripts/prerender.mjs  HTML generálás nyelvenként + sitemap.xml + robots.txt
```

## Design

A színek és betűk a vialit.at oldalról származnak: piros `#D7181D`, sárga `#F7CB01`,
antracit `#3D3D3B`, világosszürke `#F4F4F4`; szövegtörzs Helvetica, címsorok Source Sans 3
(helyben kiszolgálva a `@fontsource` csomagból, Google Fonts hívás nélkül, GDPR-barát módon).
