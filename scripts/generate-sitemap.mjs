import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, movies } from '../src/data/movies.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseUrl = 'https://tamil-mob.skyrovix.online';
const today = new Date().toISOString().slice(0, 10);

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const urls = [
  { loc: `${baseUrl}/`, changefreq: 'daily', priority: '1.0' },
];

for (const c of categories) {
  urls.push({
    loc: `${baseUrl}/?cat=${encodeURIComponent(c.key)}`,
    changefreq: c.key === 'top10' || c.key === 'recent' ? 'daily' : 'weekly',
    priority: c.key === 'top10' || c.key === 'recent' ? '0.9' : '0.8',
  });
}

const seen = new Set();
for (const m of movies) {
  if (!m.title) continue;
  const key = m.title.toLowerCase();
  if (seen.has(key)) continue;
  seen.add(key);
  urls.push({
    loc: `${baseUrl}/?movie=${encodeURIComponent(m.title)}`,
    changefreq: 'weekly',
    priority: '0.7',
  });
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (u) =>
      `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outPath = path.resolve(__dirname, '../public/sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated ${outPath} with ${urls.length} URLs`);
