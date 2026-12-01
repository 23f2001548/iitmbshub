// Rasterizes the SVG brand sources into the PNGs referenced by the head/manifest.
// Run: node scripts/gen-images.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url));
const src = (p) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));

const icon = readFileSync(pub('favicon.svg'));
const maskable = readFileSync(src('icon-maskable.svg'));
const og = readFileSync(src('og.svg'));

const jobs = [
  [icon, 192, 192, 'icon-192.png', 640],
  [icon, 512, 512, 'icon-512.png', 640],
  [icon, 180, 180, 'apple-touch-icon.png', 640],
  [maskable, 512, 512, 'icon-maskable-512.png', 640],
  [og, 1200, 630, 'og-image.png', 96],
];

for (const [buf, w, h, out, density] of jobs) {
  await sharp(buf, { density }).resize(w, h).png().toFile(pub(out));
  console.log('wrote', out, `${w}x${h}`);
}
console.log('done');
