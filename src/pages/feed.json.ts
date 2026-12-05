import { site } from '../data/site';
import { posts, pageUrl } from '../data/content';

export function GET() {
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: site.name,
    home_page_url: site.url + '/',
    feed_url: site.url + '/feed.json',
    description: site.description,
    items: posts.map((p) => ({
      id: site.url + pageUrl(p),
      url: site.url + pageUrl(p),
      title: p.title,
      summary: p.description,
      image: p.image ? site.url + p.image : undefined,
      date_published: new Date(p.date + ':00Z').toISOString(),
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), { headers: { 'Content-Type': 'application/feed+json; charset=utf-8' } });
}
