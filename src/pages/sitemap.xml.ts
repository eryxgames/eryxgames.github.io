import { site } from '../data/site';
import { games } from '../data/games';
import { tools } from '../data/tools';
import { activeTopics, itemsOf, galleryItems, galleryHub, fullOf, itemAlt, type GalleryItem } from '../data/gallery';
import { getPages, getTags, pageUrl } from '../data/content';
import { getLocations, locationUrl } from '../data/starmap';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export async function GET() {
  const pages = await getPages();
  const allTags = await getTags();
  const places = await getLocations();
  const pics = (list: GalleryItem[]) => list.filter((i) => !i.model && !i.video && !i.youtube);
  const urls: { loc: string; lastmod?: string; images?: GalleryItem[] }[] = [
    { loc: '/' }, { loc: '/universe/' }, { loc: '/games/' }, { loc: '/tools/' }, { loc: '/devlog/' }, { loc: '/devlog/news/' }, { loc: '/devlog/notes/' }, { loc: '/beta/' }, { loc: '/community/' }, { loc: '/community/events/' }, { loc: '/tags/' }, { loc: '/press/' }, { loc: '/privacy/', lastmod: '2026-12-21' }, { loc: '/terms/', lastmod: '2026-12-21' },
    { loc: '/universe/star-map/' },
    ...places.map((p) => ({ loc: locationUrl(p.id) })),
    ...games.map((g) => ({ loc: `/games/${g.id}/` })),
    ...tools.map((t) => ({ loc: `/tools/${t.id}/`, lastmod: t.released })),
    ...activeTopics().map((t) => ({ loc: `/gallery/${t.id}/`, images: pics(itemsOf(t.id)) })),
    ...pages.map((p) => ({ loc: pageUrl(p), lastmod: p.date ? p.date.slice(0, 10) : undefined, images: pageUrl(p) === galleryHub ? pics(galleryItems) : undefined })),
    ...allTags.map((t) => ({ loc: `/tags/${t}/` })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url><loc>${site.url}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.images ?? []).map((i) => `<image:image><image:loc>${esc(new URL(fullOf(i), site.url).href)}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
