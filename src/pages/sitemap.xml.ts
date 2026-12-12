import type { APIRoute } from 'astro';
import { POE2_CLASSES } from '../data/poe2';

const SITE = 'https://poe2namegen.github.io';

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const staticPages: SitemapEntry[] = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/guild-names/', changefreq: 'weekly', priority: '0.8' },
  { path: '/item-names/', changefreq: 'weekly', priority: '0.8' },
  { path: '/build-names/', changefreq: 'weekly', priority: '0.8' },
  { path: '/naming-rules/', changefreq: 'monthly', priority: '0.7' },
];

const classPages: SitemapEntry[] = POE2_CLASSES.map((cls) => ({
  path: `/classes/${cls.slug}/`,
  changefreq: 'weekly',
  priority: cls.status === 'playable' ? '0.9' : '0.7',
}));

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const entries = [...staticPages, ...classPages];

  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${SITE}${entry.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
