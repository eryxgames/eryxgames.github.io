import { site } from '../data/site';
import { games } from '../data/games';
import { tools } from '../data/tools';
import { getPages, getTags, pageUrl } from '../data/content';

export async function GET() {
  const pages = await getPages();
  const allTags = await getTags();
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/' }, { loc: '/universe/' }, { loc: '/games/' }, { loc: '/tools/' }, { loc: '/devlog/' }, { loc: '/beta/' }, { loc: '/tags/' }, { loc: '/press/' }, { loc: '/privacy/' },
    ...games.map((g) => ({ loc: `/games/${g.id}/` })),
    ...tools.map((t) => ({ loc: `/tools/${t.id}/`, lastmod: t.released })),
    ...pages.map((p) => ({ loc: pageUrl(p), lastmod: p.date ? p.date.slice(0, 10) : undefined })),
    ...allTags.map((t) => ({ loc: `/tags/${t}/` })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site.url}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
