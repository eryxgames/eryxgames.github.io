// The star map's data, built from src/content/locations/ and src/data/starmap.ts.
import { getLocations, routes, locationUrl } from '../../../data/starmap';
import { games } from '../../../data/games';

export async function GET() {
  const list = await getLocations();
  const gameName = (id: string) => games.find((g) => g.id === id)?.name ?? id;
  const locations = list.map(({ id, data: d }) => ({
    id, name: d.name, kind: d.kind, status: d.status, games: d.games.map(gameName), gameIds: d.games, cargo: d.cargo ?? '', portal: d.portal,
    hz: d.hazard, stage: d.stage, ra: d.real.ra ?? null, dec: d.real.dec ?? null, dist: d.real.distance_ly,
    temp: d.real.temperature_k ?? 0, size: d.real.size_deg ?? 0,
    real: { name: d.real.name, con: d.real.constellation, spec: d.real.spectral, see: d.real.see ?? '', notes: d.real.notes ?? '' },
    lore: { summary: d.lore.summary, faction: d.lore.faction ?? '', note: d.lore.note ?? '' },
    differs: d.differs ?? '', url: locationUrl(id),
  }));
  // Games that have places on the map, for the "Show places from" menu and #game-id links.
  const withPlaces = Object.fromEntries(games.filter((g) => list.some((l) => l.data.games.includes(g.id))).map((g) => [g.id, g.name]));
  return new Response(JSON.stringify({ locations, routes, games: withPlaces }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
