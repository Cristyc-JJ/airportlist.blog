import { getCollection } from 'astro:content';
import { BRANDS } from '@/data/brands';
import { SITE_META } from '@/data/navigation';

const STATIC_PATHS = [
  '/',
  '/airport-recommendation/',
  '/airport-ranking/',
  '/brands/',
  '/airport-price/',
  '/stable-airport/',
  '/cheap-airport/',
  '/dedicated-line-airport/',
  '/tizi-recommendation/',
  '/vpn-recommendation/',
  '/vpn-vs-airport/',
  '/clash-guide/',
  '/airport-knowledge/',
  '/troubleshooting/',
  '/articles/',
  '/about/',
  '/methodology/',
  '/editorial-standards/',
  '/data-sources/',
  '/privacy/',
  '/terms/',
  '/disclaimer/',
  '/correction/',
  '/changelog/',
  '/sitemap/',
];

export async function GET() {
  const articles = await getCollection('articles');
  const base = SITE_META.domain.replace(/\/$/, '');

  const urls = [
    ...STATIC_PATHS.map((p) => ({ loc: `${base}${p}`, lastmod: SITE_META.updatedAt })),
    ...BRANDS.map((b) => ({ loc: `${base}/brands/${b.slug}/`, lastmod: SITE_META.updatedAt })),
    ...articles.map((a) => ({ loc: `${base}/articles/${a.id}/`, lastmod: a.data.updatedAt })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
