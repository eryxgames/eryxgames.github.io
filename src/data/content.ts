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
  tags: string[];
  kind: 'post' | 'page';
  section: 'tcg' | 'ttrpg' | 'universe' | 'devlog';
}

export const pages = pagesData as Page[];
export const posts = pages.filter((p) => p.kind === 'post').sort((a, b) => (a.date! < b.date! ? 1 : -1));
export const pageUrl = (p: Page) => `/${p.slug}.html`;
export const getPage = (slug: string) => pages.find((p) => p.slug === slug)!;

export const tagNames: Record<string, string> = { story: 'Stories', development: 'Development', download: 'Download' };
export const allTags = [...new Set(pages.flatMap((p) => p.tags))].sort();

const raw = import.meta.glob('../content/legacy/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const pageHtml = (slug: string) => raw[`../content/legacy/${slug}.html`];

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const sectionCrumb: Record<Page['section'], { name: string; href: string }[]> = {
  tcg: [{ name: 'Games', href: '/games/' }, { name: 'Eryxian TCG', href: '/games/eryxian-tcg/' }],
  ttrpg: [{ name: 'Games', href: '/games/' }, { name: 'Eryxian TTRPG', href: '/games/eryxian-ttrpg/' }],
  universe: [{ name: 'Universe', href: '/universe/' }],
  devlog: [{ name: 'Devlog', href: '/devlog/' }],
};
