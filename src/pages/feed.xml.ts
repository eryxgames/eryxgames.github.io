import { site } from '../data/site';
import { getPosts, pageUrl } from '../data/content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const iso = (d: string) => new Date(d + ':00Z').toISOString();

export async function GET() {
  const posts = await getPosts();
  const body = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${esc(site.name)}</title>
  <subtitle>${esc(site.description)}</subtitle>
  <link href="${site.url}/feed.xml" rel="self" />
  <link href="${site.url}/" />
  <id>${site.url}/</id>
  <updated>${iso(posts[0].date!)}</updated>
${posts.map((p) => `  <entry>
    <title>${esc(p.title)}</title>
    <link href="${site.url}${pageUrl(p)}" />
    <id>${site.url}${pageUrl(p)}</id>
    <updated>${iso(p.date!)}</updated>
    <author><name>${esc(site.author)}</name></author>
    <summary>${esc(p.description)}</summary>
  </entry>`).join('\n')}
</feed>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
}
