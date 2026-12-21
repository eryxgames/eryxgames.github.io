// Screensavers and glitches of the fun terminal. How to change them: docs/EDITING.md ("Fun terminal").
//
// - `ads` holds the words of the lore adverts: logo, slogans, small print.
// - `fx` says when a screensaver starts and how often a terminal glitches.
// - `games` says, per game, which screensaver comes first, which ones it prefers, how badly the
//   terminal glitches, and what the glitches say.
// - `sponsors` is a second set of adverts for the same companies, in another style: a gradient
//   logo and other slogans, with one of the screensavers playing behind as the `scene`.
// The moving pictures themselves are in src/terminal-fx/savers, one file each.
import type { AdCopy, FxConfig, PoolEntry, Sponsor } from '../terminal-fx/types';

// ── The adverts. The key is the screensaver's file name in src/terminal-fx/savers. ─────────────
export const ads: Record<string, AdCopy> = {
  inco: {
    company: 'IN/CO',
    slogans: [
      'ENLIST TODAY. REMEMBER IT AS YOUR OWN IDEA.',
      'The Terran Mandate needs you. You need the Terran Mandate. You do now.',
      'Please remain in formation.',
      'Survival is optional. Enthusiasm is not.',
      'Side effects may include loyalty.',
    ],
    fine: 'IN/CO, the Instruction & Neuro-Conditioning Office. Recruiting for the expeditionary forces of the Terran Mandate. This is not an invasion. Enjoy the simulation. Blinking during this message counts as consent.',
  },
  hansa: {
    company: 'Hauler Hansa',
    slogans: [
      'THE NEEDLE CONVOY. NOW BOARDING FOR TAU CETI.',
      'Other stars. Eventually.',
      'One ship. Forty kilometres. No turning circle.',
      'Your cargo arrives. Your grandchildren sign for it.',
      'Hansa: a captain is a ship\'s memory. The cat is its conscience.',
    ],
    fine: 'Hauler Hansa. Arrival times are estimates and are given in generations. Module 4 is leaking and we know. The cat is not Hansa staff. Loans are due on docking.',
  },
  foopp: {
    company: 'Foopp',
    slogans: [
      'FOOPP. IT IS FOOD. PROBABLY.',
      'Feeding generation ships since generation one.',
      'Three flavours: Beige, Grey and Limited Edition Beige.',
      'Best before: the heat death of the universe.',
      'Whatever goes in, Foopp comes out.',
    ],
    fine: 'Foopp food processing plant, supplier to generation ships. Contains 100% of things. May contain traces of the previous batch, the packaging, or hope. Do not ask what the fish was.',
  },
  sarco: {
    company: 'Sarco',
    slogans: [
      'SLEEP LIKE THE DEAD. WAKE UP RICH.',
      'First class is horizontal.',
      'Three hundred years pass like a dream. A very cold dream.',
      'Now with a window. Nothing to see, but it is yours.',
      'You only live once. Stretch it.',
    ],
    fine: 'Sarco stasis sarcophagi for the discerning traveller. Waking guaranteed*. *The guarantee is void if the guarantor is also asleep. Interest shown is illustrative. Neon trim is extra.',
  },
  'visit-eryxia': {
    company: 'Visit Eryxia',
    slogans: [
      'THREE SUNS. NO WAITING.*',
      '*Travel time: 300 years.',
      'Now recruiting: scientists, scavengers, optimists.',
      'Delivering personnel for 300 years. Some have arrived.',
      'Return tickets are under review.',
    ],
    fine: 'Visit Eryxia exploration agency. GW Orionis, 1,330 light years, one way. Please leave the ruins sealed. The gastropoids were here first and would like you to know it.',
  },
  neurodroid: {
    company: 'Neurodroid',
    slogans: [
      'GANGLIA NODE G-7. METRIC COMPUTING.',
      'It thinks in tens, so you do not have to.',
      'One hundred billion synapses. Zero opinions.',
      'Now with 40% fewer intrusive thoughts.',
      'Ask about the family plan: one mind, five bodies.',
    ],
    fine: 'Neurodroid metric computing ganglia. Nodes are grown, not built. Do not name your node. Do not ask your node what it dreams about. Imperial units void the warranty.',
  },
  azuza: {
    company: 'Azuza',
    slogans: [
      'AZUZA. SODA. DOPE.',
      'Tastes like ultraviolet.',
      'Legal in three systems. Delicious in all of them.',
      'Shake well. Shake yourself. Shake.',
      'The only thing on this ship with bubbles on purpose.',
    ],
    fine: 'Azuza soda dope. Not for pilots, pets or persons currently in stasis. If the fizzing has not stopped after four hours, enjoy it. Do not mix with Foopp. Nobody knows why.',
  },
};

// ── The second set: sponsored messages. Shown by savers/sponsored.ts; `ad <key>` in the terminal. ──
export const sponsors: Record<string, Sponsor> = {
  inco: {
    logo: 'IN/CO',
    name: 'Instruction & Neuro-Conditioning Office',
    colours: ['#40c8ff', '#e8e8e0'],
    slogans: [
      'The Terran Mandate needs you. In formation.',
      'Serve six months. Come home eighty years later. Your rent is paid.*',
      'Conditioning is painless. Every recruit says so, word for word, at the same time.',
      'Not an invasion. A long visit.',
      'Please remain in formation. Survival is optional.',
    ],
    fine: '*In Mandate scrip, valid in the Mandate. Opinions installed during conditioning are the property of IN/CO. Enjoy the simulation.',
    scene: 'incomers-march',
    with: { captions: ['Recruits wanted.'] },
  },
  hansa: {
    logo: 'HANSA',
    name: 'Hauler Hansa · convoys to other stars',
    colours: ['#f90', '#ffd84a'],
    slogans: [
      'Your cargo, there by next millennium.',
      'Join the convoy: 400 haulers, one direction, no refunds.',
      'We haul it. We log it. We are mostly sure where it is.',
      'Convoy Kepler-7 leaves in 3 days and arrives in 2,940 years. Board early.',
      'A captain is a ship\'s memory. Ours remember to invoice.',
    ],
    fine: 'Hansa share 8% of every hold. Perishables carried at the owner\'s risk and the next owner\'s risk. The ship\'s cat is not for sale.',
    scene: 'convoy',
    with: { captions: ['CONVOY HH-0417 · OUTBOUND', 'ETA: 2,940 years · on schedule'] },
  },
  foopp: {
    logo: 'FOOPP',
    name: 'Foopp food processing · supplier to generation ships',
    colours: ['#c8e07a', '#7ae0c0'],
    slogans: [
      'Feeding generations. All forty of them.',
      'Nutrient Cube No. 3, now with texture.',
      'Taste what your great-great-grandparents tasted. It is the same batch.',
      'Best before: arrival.',
      'Ask the captain for Foopp. The captain has no choice.',
    ],
    fine: 'Foopp cubes are 100% recycled. Please do not ask from what. Flavour arrives with generation 12.',
    scene: 'conveyor',
    with: { label: 'CUBES PRESSED' },
  },
  sarco: {
    logo: 'SARCO',
    name: 'Sarco stasis pods · first class, frozen',
    colours: ['#9fd8ff', '#ff6ad5'],
    slogans: [
      'Sleep like you are rich. Because you are.',
      'Fall asleep in Neon City. Wake up a legend, or an exhibit.',
      'Coach class travels awake. You do not have to.',
      'Now with Dream Channel: four hundred years of curated nostalgia.',
      'Your money keeps working. You do not.',
    ],
    fine: 'Sarco is not responsible for heirs, inflation, revolutions or the heat death of your portfolio. Defrost before use.',
    scene: 'pod',
  },
  eryxia: {
    logo: 'ERYXIA',
    name: 'Eryxia Exploration Agency · personnel wanted',
    colours: ['#ffd27a', '#b07cff'],
    slogans: [
      'Visit Eryxia. Three suns. Zero commute.',
      'Delivering personnel on time for three hundred years.',
      'Scientists, scavengers, soldiers: Eryxia has a ruin for everyone.',
      'Return tickets on sale next era.',
      'Leave the ruins sealed. This is not a suggestion.',
    ],
    fine: 'Gastropoids are not included, but they are present. Supply ship expected in 110 years. Bring a coat for Nyx season.',
    scene: 'orrery',
  },
  neurodroid: {
    logo: 'NEURO',
    name: 'Neurodroid metric computing · ganglia nodes for rent',
    colours: ['#9ff8ff', '#2a7fd0'],
    slogans: [
      'Rent a ganglion. Think bigger, by the synapse.',
      'Metric computing: billed per thought, rounded up.',
      'Node G-12: 4.8 petathoughts, slightly anxious.',
      'Your idle neurons could be mining someone else\'s dreams.',
      'Every node is a happy node. Ask it.',
    ],
    fine: 'Neurodroid nodes may form opinions. Opinions are the property of Neurodroid. Do not feed the nodes after midnight, ship time.',
    scene: 'neural',
  },
  azuza: {
    logo: 'AZUZA',
    name: 'Azuza · the soda that drinks you back',
    colours: ['#ff4fa3', '#40e0d0'],
    slogans: [
      'Fizz the void.',
      'Zero sugar. Zero gravity. Zero recollection.',
      'New for Nyx season: chaos cherry.',
      'Open a can. Open your third eye. Close both before landing.',
      'Nine out of ten pilots. The tenth is still up there.',
    ],
    fine: 'Side effects include euphoria, synaesthesia, mild prophecy and seeing this message. Not for pilots. Especially not for pilots.',
    scene: 'bubbles',
  },
};

// ── Shared settings ────────────────────────────────────────────────────────────────────────────
export const fx = {
  idle: [10, 15] as [number, number], // seconds without mouse or keyboard before a screensaver starts
  rotate: 24, // seconds before the next screensaver takes over
  // How often a terminal glitches by itself, in seconds, for glitch levels 1, 2 and 3. Level 0 never does.
  every: { 1: [45, 110], 2: [18, 45], 3: [6, 16] } as Record<number, [number, number]>,
  adverts: ['inco', 'hansa', 'foopp', 'sarco', 'visit-eryxia', 'neurodroid', 'azuza'],
  science: ['three-suns', 'lorenz', 'pulsar', 'plasma', 'warp', 'mandelbrot', 'helix'],
  // Adverts with words only (a key in `ads`, no file in savers): shown by the plain `billboard` screensaver.
  billboards: [] as string[],
  // Screensavers that take options (`with`) and work without them too.
  more: ['starfield', 'orrery', 'attractor', 'torus', 'life', 'harmonograph', 'd20', 'incomers-march', 'rootless', 'convoy'],
  nods: ['tcg-cards', 'ttrpg-d20', 'civ-life', 'gordian-sky', 'clio-raycaster', 'incomers'],
  // Said in red by the `whisper` glitch, on any terminal.
  whispers: [
    'are you still there?',
    'packet lost. packet found. packet lost again.',
    'this terminal is not connected to anything. it is polite to type anyway.',
    'someone on deck 2 says hi',
  ],
  // Shown for a moment by the `title` glitch.
  titles: ['eryx-terminal: signal weak', 'eryx-terminal: who is typing'],
  // Shown in the dark by the `crash` glitch.
  crash: ['[ FAIL ] display', '[  OK  ] turning it off and on again', '[  OK  ] that usually works'],
};

// After a visitor wakes the terminal, it says what was on, with a link.
export const links: Record<string, { label: string; href: string }> = {
  'tcg-cards': { label: 'Eryxian TCG', href: '/games/eryxian-tcg/' },
  'ttrpg-d20': { label: 'Eryxian TTRPG', href: '/games/eryxian-ttrpg/' },
  'civ-life': { label: 'Eryxian Civilizations', href: '/games/eryxian-civilizations/' },
  'gordian-sky': { label: 'Gordian Moon', href: '/games/gordian-moon/' },
  'clio-raycaster': { label: 'CLIo', href: '/games/clio/' },
  hansa: { label: 'Cargo', href: '/games/cargo/' },
  incomers: { label: 'INCOMERS', href: 'https://github.com/eryxgames/incomers' },
  'three-suns': { label: 'the star map', href: '/universe/star-map/' },
};

// The three suns of Eryxia, for the `orrery` screensaver.
const ERYXIA_SKY = {
  bodies: [
    { name: 'Athe', colour: '#ffd27a', orbit: 0.07, period: 7, size: 2.2 },
    { name: 'Nyx', colour: '#b07cff', orbit: 0.07, period: 7, phase: Math.PI, size: 1.8 },
    { name: 'Khao', colour: '#ff6a5a', orbit: 0.92, period: 60, phase: 1, size: 2 },
    { name: 'Eryxia', colour: '#4af', orbit: 0.45, period: 22, phase: 2.4, size: 1.3 },
  ],
  captions: ['GW ORIONIS: ATHE · NYX · KHAO', 'Season: Nyx. Chaos cycle rising.', 'Next supply ship: 110 years.'],
};

// ── Per game, keyed by the id in games.ts ──────────────────────────────────────────────────────
interface GameFx {
  lead?: string; // the first screensaver this terminal shows
  // Screensavers set up for this game: { saver, with: options, title } or { sponsor: '<key of sponsors>' }.
  plays?: Array<PoolEntry | { sponsor: string }>;
  likes?: string[]; // shown three times as often as the rest
  skip?: string[]; // never shown here
  glitch?: number; // 0 never, 1 now and then (the default), 2 rough, 3 failing
  whispers?: string[];
  titles?: string[];
  crash?: string[];
}
export const games: Record<string, GameFx> = {
  'eryxian-tcg': {
    plays: [
      { saver: 'orrery', with: ERYXIA_SKY, title: 'Eryxia: the three suns' },
      { sponsor: 'eryxia' },
      { saver: 'attractor', title: 'Nyx season weather model' },
      { sponsor: 'azuza' },
      { saver: 'life', with: { captions: ['Ballast spores: generation {gen}', 'Colony count: {pop}. Leave it sealed.'] }, title: 'Ballast spore culture' },
      { sponsor: 'neurodroid' },
    ],
    lead: 'tcg-cards', likes: ['visit-eryxia', 'three-suns', 'inco'],
    whispers: ['...the ruins are not empty...', 'Collective uplink: who is reading this?', 'a gastropoid is chewing the uplink cable', 'the Ballast says hello. duck.', 'your deck shuffled itself. it does that.'],
  },
  'eryxian-ttrpg': {
    plays: [
      { saver: 'd20', with: { results: { 20: 'Critical. Describe it.', 1: 'The GM smiles.', 13: 'Thirteen. The GM writes something down.' } }, title: 'Rolling for initiative' },
      { sponsor: 'sarco' },
      { saver: 'harmonograph', title: 'Xenotikon: specimen 41, tail motion' },
      { sponsor: 'foopp' },
      { sponsor: 'eryxia' },
    ],
    lead: 'ttrpg-d20', likes: ['helix', 'visit-eryxia', 'lorenz'],
    whispers: ['The GM rolls behind the screen.', '...roll for sanity...', 'the GM rolled behind the screen. twice.', 'roll for terminal stability: 3', 'the snacks are still insufficient'],
  },
  'eryxian-civilizations': {
    plays: [
      { saver: 'life', with: { captions: ['Era {gen}. Population {pop}.', 'Agreements: 0. Empires: rising.', 'Every empire was built on a ruin.'] }, title: 'Rise and fall of civilizations' },
      { sponsor: 'inco' },
      { saver: 'orrery', with: ERYXIA_SKY, title: 'Council astronomer' },
      { sponsor: 'hansa' },
      { saver: 'attractor', title: 'Trade balance, simulated' },
    ],
    lead: 'civ-life', likes: ['three-suns', 'mandelbrot', 'visit-eryxia'],
    whispers: ['Motion 8: delete motion 7.', 'The empty chair has spoken.', 'motion 8: investigate the flickering', 'the empty chair creaked', 'treaty lost in transmission. war by default.'],
  },
  cargo: {
    plays: [
      { saver: 'convoy', with: { captions: ['CONVOY HH-0417 · OUTBOUND', 'Next stop: Omega XIV', 'Module 4: still leaking'] }, title: 'Convoy cam' },
      { sponsor: 'hansa' },
      { sponsor: 'foopp' },
      { saver: 'starfield', with: { caption: 'Jump drive: cruising' }, title: 'Jump in progress' },
      { sponsor: 'azuza' },
      { sponsor: 'sarco' },
    ],
    lead: 'hansa', likes: ['foopp', 'sarco', 'azuza', 'warp'],
    whispers: ['M6: something knocked. From inside.', 'Bugrat count: rising', 'jjjjjjjjkkkkkk;;;;   [cat on keyboard]', 'module 4 is leaking into the wiring', 'bugrats have reached the data bus', 'Hansa reminds you: the loan does not glitch'],
    titles: ['cargo-terminal: Hauler Hansa, the cat\'s chair'],
  },
  'gordian-moon': {
    plays: [
      {
        saver: 'orrery',
        with: {
          bodies: [
            { name: 'Er Prime', colour: '#ffe0a0', orbit: 0.08, period: 9, size: 2 },
            { name: 'Er Minor', colour: '#ff9a60', orbit: 0.14, period: 9, phase: Math.PI, size: 1.3 },
            { name: 'Gord', colour: '#d8a060', orbit: 0.72, period: 48, phase: 2, size: 5 },
            { name: 'the moon', colour: '#aab', orbit: 0.16, period: 6, around: 2, size: 0.9 },
          ],
          captions: ['THE SKY OVER FER', 'Gord rising. Two suns, one slow dance.', 'The moon is older than it looks.'],
        },
        title: 'Reading the sky',
      },
      { sponsor: 'neurodroid' },
      { saver: 'life', with: { captions: ['Households at work: {pop}', 'Season {gen} of 24. Iron holds.'] }, title: 'The holds' },
      { sponsor: 'sarco' },
      { sponsor: 'azuza' },
    ],
    lead: 'gordian-sky', likes: ['pulsar', 'lorenz', 'plasma'],
    glitch: 3,
    whispers: ['THIS TERMINAL IS CLEVERER THAN IRON',
        '...below the hold, something counts...',
        'it will not last',
        'the elders say there is no deck',
        'notice: growing', 
      'this terminal is cleverer than iron. the moon has noticed.',
      'the moon is older than it looks',
      'do not light the signal fire again',
      'iron does not flicker. this does.',
      'something below is reading along',
    ],
    titles: ['gordian-terminal: it is looking back', 'gordian-terminal: below the hold', 'iron-terminal: Fer of the Fers'],
    crash: ['[ FAIL ] this terminal', '         cause: cleverer than iron', '[  OK  ] iron', 'restoring the ledger from the elders\' memory...'],
  },
  clio: {
    plays: [
      { saver: 'rootless', title: 'RØØTLESS: attract mode' },
      { saver: 'incomers-march', title: 'INCOMERS: IN/CO simulation' },
      { sponsor: 'inco' },
      { saver: 'torus', with: { caption: 'CLIo 3D layer: self-test' }, title: '3D layer test' },
      { sponsor: 'azuza' },
      { saver: 'starfield', title: 'Erebus: last watch' },
    ],
    lead: 'clio-raycaster', likes: ['incomers', 'inco', 'neurodroid'],
    whispers: ['player two has joined. (no, they have not)', 'Traceback (most recent call last): just kidding', 'a frame was dropped. it has been picked up.', 'the monsters stepped while you were not looking', 'E1M1: boot sector unstable'],
  },
};

// Puts it together for one game page.
export function fxFor(game: string): FxConfig {
  const g = games[game] ?? {};
  const level = g.glitch ?? 1;
  const all = [...fx.nods, ...fx.adverts, ...fx.science].filter((id) => !g.skip?.includes(id));
  const plays: PoolEntry[] = (g.plays ?? []).map((p) => ('saver' in p ? { weight: 2, ...p } : { saver: 'sponsored', sponsor: p.sponsor, weight: 2 }));
  const taken = new Set(plays.map((p) => p.sponsor ?? p.saver));
  const pool: PoolEntry[] = [
    ...all.map((saver) => ({ saver, weight: saver === g.lead || g.likes?.includes(saver) ? 3 : 1 })),
    ...plays,
    ...fx.more.filter((id) => !taken.has(id) && !g.skip?.includes(id)).map((saver) => ({ saver })),
    ...Object.keys(sponsors).filter((k) => !taken.has(k)).map((sponsor) => ({ saver: 'sponsored', sponsor })),
    ...fx.billboards.map((ad) => ({ saver: 'billboard', ad })),
  ];
  return {
    game,
    idle: fx.idle,
    rotate: fx.rotate,
    lead: g.lead,
    pool,
    ads,
    sponsors,
    links,
    glitch: { level, every: fx.every[level] ?? fx.every[1] },
    whispers: [...(g.whispers ?? []), ...(level >= 3 ? [] : fx.whispers)],
    titles: g.titles ?? fx.titles,
    crash: g.crash ?? fx.crash,
  };
}
