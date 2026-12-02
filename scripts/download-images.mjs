// Downloads the product photos from vialit.at into public/images/products/<slug>.<ext>.
// Runs automatically before `npm run dev` and `npm run build`; files already present are skipped.
// Run it manually with: npm run images  (add --force to download everything again)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'product-images.json'), 'utf8'));
const outDir = path.join(root, 'public', 'images', 'products');
const force = process.argv.includes('--force');

fs.mkdirSync(outDir, { recursive: true });

let failed = 0;
for (const [slug, url] of Object.entries(manifest)) {
  const ext = path.extname(new URL(url).pathname) || '.jpg';
  const file = path.join(outDir, `${slug}${ext}`);
  if (!force && fs.existsSync(file)) continue;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log(`  ✓ ${slug}${ext}`);
  } catch (err) {
    failed++;
    console.warn(`  ✗ ${slug}: ${url} (${err.message})`);
  }
}

if (failed) {
  console.warn(`${failed} image(s) could not be downloaded; those cards show the placeholder graphic.`);
}
