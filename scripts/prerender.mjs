// Writes a fully rendered, SEO-ready HTML file for each language:
//   dist/index.html     -> Romanian (/), the default
//   dist/hu/index.html  -> Hungarian (/hu/)
//   dist/en/index.html  -> English (/en/)
// plus dist/sitemap.xml and dist/robots.txt.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, renderHead, renderSitemap, renderRobots, languages, langPath } = await import(
  pathToFileURL(serverEntry).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

for (const lang of languages) {
  const html = template
    .replace('<html lang="ro">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', renderHead(lang))
    .replace('<!--app-html-->', render(lang));

  const outDir = path.join(dist, langPath[lang]);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  console.log(`prerendered ${langPath[lang]}`);
}

fs.writeFileSync(path.join(dist, 'sitemap.xml'), renderSitemap());
fs.writeFileSync(path.join(dist, 'robots.txt'), renderRobots());
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('sitemap.xml + robots.txt written');
