# Star map

The star map shows every place in the Eryxian universe at its real position in the sky and in the galaxy. This file is the reference for changing it.

- Full map: `/universe/star-map/`
- One page per place: `/universe/star-map/<id>/`, for example `/universe/star-map/gordian/`
- One view per game: `/universe/star-map/#<game id>`, for example `/universe/star-map/#cargo` or `#gordian-moon`
- Small map on the Universe page, on each place's page, and on each game's page that has places
- Link to one place on the full map: `/universe/star-map/#<place id>`, for example `#gordian`
- Data for the map script: `/universe/star-map/data.json` (built, do not edit)

## Where things live

| What | Where |
| --- | --- |
| Places (one Markdown file each) | `src/content/locations/` |
| Template for a new place | `src/content/locations/_template.md` |
| Fields and allowed values (checked at build) | `src/content.config.ts`, collection `locations` |
| Hauler routes, labels for kinds and statuses | `src/data/starmap.ts` |
| Map drawing, looks, layers, controls | `src/scripts/starmap.js` |
| Component and its styles | `src/components/StarMap.astro` |
| Full map page | `src/pages/universe/star-map/index.astro` |
| Place pages | `src/pages/universe/star-map/[id]/index.astro` |
| Data endpoint | `src/pages/universe/star-map/data.json.ts` |
| Background stars, constellation lines, Milky Way outline | `public/starmap/sky.json` (from d3-celestial, BSD licence in `public/starmap/LICENSE-d3-celestial.txt`) |

The map loads only when it scrolls into view. It fetches `sky.json` (about 240 KB, about 80 KB compressed) and `data.json` once per page, and draws on one canvas. It redraws only when something changes. The site's no-third-party rule holds: no external scripts, fonts or requests.

## Add a place

1. Copy `src/content/locations/_template.md` to a new file. The file name is the id and the address, so use lowercase words with hyphens, for example `kepler-62.md`. Never rename a published file; its page address would change.
2. Fill in the fields (below). Take the real values from [SIMBAD](https://simbad.cds.unistra.fr/simbad/) or the Gaia archive, never from memory.
3. Run `npm run build`. A wrong value or a missing field stops the build with a message naming the file.
4. Check the place on `/universe/star-map/#<id>` with `npm run dev`.

The place appears on the full map, gets its own page, is listed in the table under the map and in the sitemap, and becomes searchable.

## Fields

| Field | Meaning |
| --- | --- |
| `name` | Name in the games. |
| `kind` | `home` (Eryxia, Gordian, Ionthara), `faction` (faction homes), `landmark` (famous stars, clusters, nebulae), `extreme` (black holes, remnants, odd stars), `dark` (black hole candidates, shown by the "Gaia black holes" layer), `cargo` (Cargo trilogy places, shown by the "Cargo trilogy places" layer). Sets the marker colour. |
| `status` | `canon`, `proposed` (suggested, not decided), `candidate` (a real object being considered), `portal` (Cargo places past the Stellar Portal, drawn with a dotted ring), `not-canon` (kept for reference, such as HD 178911). Anything but `canon` is drawn fainter. |
| `games` | Game ids from `src/data/games.ts`. Shown as "Appears in" with links. |
| `cargo`, `portal` | The place code in the Cargo trilogy, and whether it lies past the Stellar Portal. |
| `hazard` | Real-science hazard, used by the Hazard scan: `flare`, `radiation`, `blackhole`, `supernova`, `debris`, `cold` (brown dwarfs), `dust`, `remnant`, `unknown`, `none`. |
| `stage` | Where the stars are in their life, used by the Life cycle lens: `nursery`, `young` (under 0.6 billion years), `mature`, `ancient` (8 billion years and older), `dying`, `failed` (brown dwarfs), `remnant`. |
| `real.ra`, `real.dec` | J2000 coordinates in degrees. Right ascension in hours times 15. Leave both out only for the Sun. |
| `real.distance_ly` | Distance in light years. Convert parsecs by multiplying by 3.2616. |
| `real.temperature_k` | Surface temperature of the main star, for the Temperature scan. Leave out for nebulae and black holes. |
| `real.size_deg` | Apparent size in the sky for nebulae and clusters, drawn as a dashed circle. |
| `real.name`, `constellation`, `spectral`, `see`, `notes` | Shown under "In our sky". |
| `lore.summary`, `faction`, `note` | Shown under "In the Eryxian universe". `faction` also draws an influence zone in the "Faction influence" layer. |
| `differs` | Where the lore and the real object disagree. Shows a "!" flag on the map and a "Where the story bends the science" box. Say what the real object is, not that the lore is wrong. |
| Text under the front matter | Optional longer Markdown text, shown on the place's page. |

## Game maps

A place belongs to a game through its `games` field. Every game with at least one place gets:

- a "Show places from" choice in the map's Scan layers panel,
- the address `/universe/star-map/#<game id>`, which frames that game's places and dims the rest,
- a "Star map" section on its game page (`/games/<game id>/`), with a small map, links to each place, and an "Open the full star map" button.

The map frames the places in the sky view when they lie close together in the sky (as for Gordian Moon), and in the galaxy view when they are spread out or include the Sun (as for Cargo). To add a place to a game, add the game id to its `games` list. Game ids are in `src/data/games.ts`.

Place pages use the place id, not the game name: Gordian Moon the place is `/universe/star-map/gordian/`, and Gordian Moon the game is `/games/gordian-moon/`.

## Add a hauler route

Routes are in `src/data/starmap.ts`, as a list of legs between place ids:

```ts
{ id: 'erebus-1', name: 'Erebus, first run', legs: [['sol', 'alpha-cen'], ['alpha-cen', 'eps-eri']] },
```

They are drawn in the galaxy view as dashed arrows when the "Hauler routes" layer is on. The build stops if a leg names a place that does not exist. The one route there now is a labelled sample; replace it with routes from the Cargo story data. Routes are the place to document human expansion over time: a later version can add a `year` to each leg and a time slider.

## Views, looks and layers

Two views share the same data:

- **Sky from Earth**: a stereographic projection of the sky, with east to the left as when you look up. Places are pinned at their real coordinates.
- **Galaxy**: the Milky Way seen from above its north pole, Sun near the bottom, galactic centre at the top. Distances are true to scale; zoom covers 10 to 100,000 light years. The spiral arms are a schematic, not data. Places are projected onto the galactic plane.

Four looks, each with its own purpose:

| Look | Use | Turns on |
| --- | --- | --- |
| Observatory | Default, in the site's colours. The only look used for small embedded maps. | |
| Tactical scan | Navigation and danger, in the style of a ship's console | Hazard scan |
| Star atlas | Classic chart; with "Black and white" it makes a printable map | |
| Nebula | Where stars are in their life | Life cycle |

Layers are listed in `LAYERS` in `src/scripts/starmap.js`. To add one: add it to `LAYERS`, draw it in `drawSky` or `drawGal` behind `if (st.on.<id>)`, and if it colours markers, add that to `marker()` and a key to `legend()`. A viewer's look and layers are remembered in their browser (key `eryx-starmap`).

"Printable map" draws the current view in black and white and opens it with a Print button.

## Use the map on another page

```astro
---
import StarMap from '../components/StarMap.astro';
---
<StarMap mode="embed" focus="gordian" view="sky" height="min(60vh, 520px)" />
```

- `mode`: `embed` (small, Observatory look only, a marker opens that place's page) or `full` (all controls; use once, on the star map page).
- `focus`: a place id to centre on.
- `game`: a game id; frames that game's places and dims the others. The game pages use this.
- `view`: `sky` or `gal`.

## Canon decisions so far

- Gordian's system is HD 176051 (49 light years, G0 and K1 pair, 61.4-year orbit, a giant planet on a 1,016-day orbit). The Cargo trilogy's HD 178911 (49 parsecs, a triple) is not canon and stays on the map as a reference.
- Eryxia is pinned to GW Orionis as in the wiki. In the Cargo era it is not yet discovered because of its distance.
- Ionthara is Kepler-444, which lies just inside Lyra; the lore's five stars differ from the real three and are flagged.
- Cygnus Prime uses Kepler-186 and Ascendancy's Pyra uses Kepler-452 as their pins. Serpent's Coil is proposed as the Eagle Nebula.

## Ideas not built yet

- A script that checks every place against SIMBAD and Gaia and reports values that changed.
- A shortlist of Gaia DR4 objects (its 23 new dormant black holes, astrometric giant planets) as candidate places.
- Years on route legs and a time slider for human expansion.
- An optional 3D view, loaded only when chosen.
