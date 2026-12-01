// Post-build: write a static dist/<route>/index.html for every route with its
// own <title>/description/canonical/OG tags, so crawlers that don't run JS still
// get correct per-route metadata. Run automatically after `vite build`.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SITE, BASE, routeMeta } from '../src/routeMeta.js';

const dist = (p) => fileURLToPath(new URL(`../dist/${p}`, import.meta.url));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const template = readFileSync(dist('index.html'), 'utf8');
let count = 0;

for (const [path, meta] of Object.entries(routeMeta)) {
  if (path === '/') continue; // dist/index.html already carries the home meta
  const url = BASE + path;
  const title = esc(meta.title);
  const description = esc(meta.description);

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);

  const dir = dist(path.replace(/^\//, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, html);
  count++;
  console.log('prerendered', path);
}

console.log(`prerender-meta: wrote ${count} route pages (SITE: ${SITE})`);
