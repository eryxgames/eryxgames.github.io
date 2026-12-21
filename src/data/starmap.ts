// Shared settings for the star map. See docs/STARMAP.md.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Location = CollectionEntry<'locations'>;

export const kindLabel: Record<string, string> = {
  home: 'Home system', faction: 'Faction system', landmark: 'Landmark', extreme: 'Extreme object', dark: 'Black hole candidate', cargo: 'Cargo trilogy',
};
export const statusLabel: Record<string, string> = {
  canon: 'Canon', proposed: 'Proposed', candidate: 'Candidate', portal: 'Past the Stellar Portal', 'not-canon': 'Not canon',
};

// Hauler routes, drawn as arrowed legs in the galaxy view (layer "Hauler routes").
// Each leg goes from one location id to another. Add real routes from the Cargo story data here.
export const routes: { id: string; name: string; legs: [string, string][] }[] = [
  { id: 'sample', name: 'Sample hauler route (illustrative)', legs: [['sol', 'alpha-cen'], ['alpha-cen', 'barnard'], ['barnard', 'eps-eri'], ['eps-eri', 'tau-ceti'], ['tau-ceti', 'teegarden']] },
];

export async function getLocations() {
  const all = await getCollection('locations');
  const ids = new Set(all.map((l) => l.id));
  for (const r of routes) for (const leg of r.legs) for (const id of leg) {
    if (!ids.has(id)) throw new Error(`Star map route "${r.id}" uses unknown location "${id}"`);
  }
  return all.sort((a, b) => a.data.real.distance_ly - b.data.real.distance_ly);
}

export const locationUrl = (id: string) => `/universe/star-map/${id}/`;

export const fmtDistance = (d: number) =>
  d === 0 ? 'Here' : `${d < 100 ? d.toLocaleString('en', { maximumFractionDigits: 1 }) : Math.round(d).toLocaleString('en')} light years`;
