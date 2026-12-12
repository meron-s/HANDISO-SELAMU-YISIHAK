import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://selamu-handiso.vercel.app').replace(/\/$/, '');
  const body = `User-agent: *
Allow: /
Disallow: /tokens

Sitemap: ${base}/sitemap.xml
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
