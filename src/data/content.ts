import { getCollection, type CollectionEntry } from 'astro:content';
import pagesData from './pages.json';

export interface Page {
  slug: string;
  title: string;
  description: string;
  date: string | null;
  updated: string | null;
  image: string | null;
  imageAlt: string | null;
  imageW: number | null;
  imageH: number | null;
  imageSide?: string | null; // tall picture beside the title, instead of the wide one under it
  imageSideAlt?: string | null;
  tags: string[];
  kind: 'post' | 'page';
  section: 'tcg' | 'ttrpg' | 'universe' | 'devlog';
  stream?: 'news' | 'notes'; // devlog tab: news for players, notes for developers
  archived?: boolean; // old article kept for the record: shown with an Archived label
  successor?: string; // for archived pages: slug or address ("/devlog/news/") of what replaces it
  successorTitle?: string; // link text when successor is an address and not an article
  parent?: string; // slug of the page this one belongs under (adds it to the breadcrumb)
  entry?: CollectionEntry<'posts'>;
}

// Pages carried over from Publii (metadata in pages.json, body in src/content/legacy/).
export const legacyPages = pagesData as Page[];

// All pages: the carried-over ones plus the Markdown articles in src/content/posts/.
export async function getPages(): Promise<Page[]> {
  // Files whose name starts with "_" are drafts.
  const entries = await getCollection('posts', (e) => !e.id.startsWith('_'));
  const md: Page[] = entries.map((e) => ({
    slug: e.id,
    title: e.data.title,
    description: e.data.description,
    date: e.data.date ? e.data.date.toISOString().slice(0, 16) : null,
    updated: e.data.updated instanceof Date ? fmtDate(e.data.updated.toISOString()) : e.data.updated ?? null,
    image: e.data.image ?? null,
    imageAlt: e.data.imageAlt ?? null,
    imageSide: e.data.imageSide ?? null,
    imageSideAlt: e.data.imageSideAlt ?? null,
    imageW: null,
    imageH: null,
    tags: e.data.tags,
    kind: e.data.date ? 'post' : 'page',
    section: e.data.section,
    stream: e.data.stream,
    archived: e.data.archived,
    entry: e,
  }));
  const taken = new Set(legacyPages.map((p) => p.slug));
  for (const p of md) if (taken.has(p.slug)) throw new Error(`Two pages use the address /${p.slug}.html`);
  return [...legacyPages, ...md];
}
export const getPosts = async () =>
  (await getPages()).filter((p) => p.kind === 'post').sort((a, b) => (a.date! < b.date! ? 1 : -1));
export const getTags = async () => [...new Set((await getPages()).flatMap((p) => p.tags))].sort();
export const pageUrl = (p: Page) => `/${p.slug}.html`;

export const tagNames: Record<string, string> = { story: 'Stories', development: 'Development', download: 'Download' };

const raw = import.meta.glob('../content/legacy/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const pageHtml = (slug: string) => raw[`../content/legacy/${slug}.html`];

// Article stickers. Only one shows: Archived (set by hand), then Updated, then New.
// Updated and New last 30 days. The page also hides them in the browser once they expire,
// so they do not linger when the site is not rebuilt for a while.
const STICKER_DAYS = 30;
const DAY = 86400000;
export function stickerOf(p: Page, now = Date.now()): { kind: 'archived' | 'updated' | 'new'; label: string; until?: string } | null {
  if (p.kind !== 'post' || !p.date) return null;
  if (p.archived) return { kind: 'archived', label: 'Archived' };
  const published = Date.parse(p.date + (p.date.length === 16 ? 'Z' : ''));
  const updated = p.updated ? Date.parse(p.updated.length === 10 ? p.updated : p.updated + ' UTC') : NaN;
  if (updated - published > DAY && now < updated + STICKER_DAYS * DAY)
    return { kind: 'updated', label: 'Updated', until: new Date(updated + STICKER_DAYS * DAY).toISOString() };
  if (now < published + STICKER_DAYS * DAY)
    return { kind: 'new', label: 'New', until: new Date(published + STICKER_DAYS * DAY).toISOString() };
  return null;
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const sectionCrumb: Record<Page['section'], { name: string; href: string }[]> = {
  tcg: [{ name: 'Games', href: '/games/' }, { name: 'Eryxian TCG', href: '/games/eryxian-tcg/' }],
  ttrpg: [{ name: 'Games', href: '/games/' }, { name: 'Eryxian TTRPG', href: '/games/eryxian-ttrpg/' }],
  universe: [{ name: 'Universe', href: '/universe/' }],
  devlog: [{ name: 'Devlog', href: '/devlog/' }],
};
