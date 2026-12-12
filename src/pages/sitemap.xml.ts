import type { APIRoute } from 'astro';

const routes = [
  '/',
  '/about',
  '/experience',
  '/research',
  '/achievements',
  '/impact',
  '/gallery',
  '/contact',
  '/cv',
  '/privacy',
];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://selamu-handiso.vercel.app').replace(/\/$/, '');
  const lastmod = '2026-12-12';
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${base}${route}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
