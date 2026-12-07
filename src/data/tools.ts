// Tools and research. One entry here makes one info card page at /tools/<id>/ and one card on /tools/.
// How to add or change a tool is described in docs/EDITING.md ("Tools").

export interface ToolLink { label: string; href: string }

export interface Tool {
  id: string; // address: /tools/<id>/ (do not change after the page has been shared)
  name: string;
  group: 'game' | 'sound';
  tagline: string; // one line, shown under the name and on the hub card
  summary: string; // one or two sentences for search engines and link previews
  what: string[]; // what it is, one or two short paragraphs
  research: string; // the research behind it, one short paragraph
  why?: string; // why this matters, one short paragraph
  card: string; // preview image, 1200 x 630, JPG or PNG, in public/media/tools/
  cardAlt: string;
  shot?: { src: string; alt: string; width: number; height: number; caption?: string }; // screenshot or GIF
  video?: { id: string; title: string }; // YouTube clip
  demo?: ToolLink;
  repo: string;
  docs?: ToolLink;
  facts: string[]; // short labels: licence, version, where it runs
  version?: string;
  released?: string; // YYYY-MM-DD
  license?: string;
  cite?: { title: string; year: number; cff?: string; doi?: string }; // shown as "How to cite"
  related: string[]; // ids of other tools
}

export const toolGroups: { id: Tool['group']; title: string; intro: string; home?: ToolLink }[] = [
  {
    id: 'game',
    title: 'Game tools',
    intro: 'Tools made while building the Eryxian games. They are free, open source, and work for other games too.',
  },
  {
    id: 'sound',
    title: 'Sound research',
    intro: 'Research tools for game sound and music from Eigensound Lab, the sound side of the same workshop.',
    home: { label: 'Eigensound Lab', href: 'https://eigensound.com' },
  },
];

export const author = { name: 'Daniel Sandner', family: 'Sandner', given: 'Daniel', orcid: '0000-0002-1041-814X' };

export const tools: Tool[] = [
  {
    id: 'clio-motion',
    name: 'CLIo Motion',
    group: 'game',
    tagline: 'Characters that move by rule, not by keyframe.',
    summary: 'CLIo Motion animates game characters by rule. Give it proportions and a task, and it works out every pose on any ground, live or baked for Unity, Godot, Unreal and CLIo.',
    what: [
      'Give a character\'s proportions and what it should do: go this fast, face that way, aim there, jump, climb, strike. CLIo Motion works out the pose at every step and on any ground: where the feet land, how the hips rise and fall, how the spine, arms, tail or wings follow.',
      'The same rules drive soldiers, a heavy mech, a hyena, a horse, a raptor, a scorpion, an octopus, a wasp and a dragon, with or without a rider. It runs live inside a game loop in 2D or 3D, or bakes to sprite sheets and glTF files that Unity, Godot, Unreal and CLIo load as ordinary animation.',
    ],
    research: 'The gait is not picked by hand. Walk, run, sneak and gallop are chosen from speed and leg length through the Froude number, the same measure that describes how animals of different sizes change gait. Feet stay planted in the world, so nothing slides on slopes, steps or rolling ground. The JavaScript version is the reference, and the C and Python versions are checked against its recorded poses.',
    why: 'A small team cannot keyframe every creature in every situation. Movement that follows from rules gives a new body a full set of clips at once, and a drawn or modelled character gets them with no rigging or animating by hand.',
    card: '/media/tools/clio-motion-card.jpg',
    cardAlt: 'CLIo Motion: characters that move by rule, not by keyframe',
    demo: { label: 'Open Gait Bench', href: 'https://eryxian.com/clio-motion/' },
    repo: 'https://github.com/eryxgames/clio-motion',
    docs: { label: 'Docs', href: 'https://github.com/eryxgames/clio-motion#readme' },
    facts: ['Apache-2.0', 'Runs in a browser', 'JavaScript, C, Python'],
    license: 'Apache-2.0',
    cite: { title: 'CLIo Motion: characters that move by rule', year: 2026 },
    related: ['ballistic', 'map-location-editor', 'eigenchip'],
  },
  {
    id: 'map-location-editor',
    name: 'Map Location Editor',
    group: 'game',
    tagline: 'Place named points on a map image and export them for your game.',
    summary: 'Map Location Editor is a browser utility for placing, managing and exporting named location points on map images as JSON for Unity and Godot.',
    what: [
      'Load a map image, click to place named locations, edit or move them, and export the list as JSON that Unity or Godot can read. The whole tool is a single HTML file, so it also works offline.',
    ],
    research: 'It came out of building the maps for the Eryxian games, where every location on a painted map needs a name and a position the game can read. Keeping the points as plain data, separate from the picture, means the art can change without placing everything again.',
    card: '/media/tools/map-location-editor-card.jpg',
    cardAlt: 'Map Location Editor: place named points on a map image',
    shot: { src: '/media/tools/map-location-editor.webp', alt: 'Map Location Editor with a map image loaded and named location points placed on it', width: 1070, height: 600 },
    demo: { label: 'Open the editor', href: 'https://eryxian.com/Map-Location-Editor/' },
    repo: 'https://github.com/eryxgames/Map-Location-Editor',
    facts: ['MIT', 'Runs in a browser', 'Single HTML file'],
    license: 'MIT',
    related: ['card-codex', 'clio-motion'],
  },
  {
    id: 'card-codex',
    name: 'Card Codex',
    group: 'game',
    tagline: 'Browse the cards of Eryxian TCG.',
    summary: 'Card Codex is the card browser for Eryxian TCG: a single page driven by one data file with every card in the game.',
    what: [
      'A card browser for the editions and decks of Eryxian TCG. It is one page driven by a single data file, so the same file that lists the cards also feeds the browser.',
    ],
    research: 'A card game is easier to balance when all the cards can be seen side by side. Keeping them as data means a card is described once and then shown here, in the game and on the Codex pages of this site.',
    card: '/media/tools/card-codex-card.jpg',
    cardAlt: 'Card Codex: browse the cards of Eryxian TCG',
    demo: { label: 'Open the Codex', href: 'https://eryxian.com/Eryxian-TCG-Codex/' },
    repo: 'https://github.com/eryxgames/Eryxian-TCG-Codex',
    docs: { label: 'Codex pages', href: '/eryxian-tcg-codex-humans.html' },
    facts: ['Runs in a browser', 'Data driven'],
    related: ['map-location-editor', 'clio-motion'],
  },
  {
    id: 'ballistic',
    name: 'Ballistic Foley Lab',
    group: 'sound',
    tagline: 'Sound effects computed from the physics of the event.',
    summary: 'Ballistic Foley Lab is a research bench for physical sound generators. Each sound is computed from speed, size, mass, energy, materials and the geometry between source and listener.',
    what: [
      'A research bench for physical sound generators. Each sound is computed from the physics of the event: speed, size, mass, energy, materials and the geometry between source and listener. A chain of action filters then pushes the result toward a film or game mix.',
      'It covers projectiles, explosions, implosions, destruction, jets and rockets, rotors, electric discharge, blasters and forcefields, and a second family for the rest of a game\'s world: liquids, mechanisms, heat, footsteps, voices, handling and fire. Everything runs locally in the browser.',
    ],
    research: 'Each source follows a published model where one exists, for example the N-wave of a supersonic projectile, blast scaling by the cube root of the charge, or the pitch of a bubble from its size. Timing, geometry and dispersion follow the physics. Where no measured level exists, the layer is set against a physical one and the tool says so, in a section on how far to trust the numbers.',
    why: 'A sound that comes from the event can follow the game: a heavier slug, a longer corridor or a different floor changes the result without a new recording. Parts that prove themselves here may move into SFX Workbench.',
    card: '/media/tools/ballistic-card.jpg',
    cardAlt: 'Ballistic Foley Lab: sound effects computed from the physics of the event',
    demo: { label: 'Open the lab', href: 'https://eigensoundlab.github.io/ballistic/' },
    repo: 'https://github.com/eigensoundlab/ballistic',
    docs: { label: 'Docs', href: 'https://github.com/eigensoundlab/ballistic#readme' },
    facts: ['Apache-2.0', 'Runs in a browser', 'Nothing is uploaded'],
    license: 'Apache-2.0',
    cite: { title: 'Ballistic Foley Lab: a research bench for physical sound generators', year: 2026 },
    related: ['sfx-workbench', 'eigenchip', 'clio-motion'],
  },
  {
    id: 'eigenchip',
    name: 'eigenchip',
    group: 'sound',
    tagline: 'Reducing music to a few chip voices.',
    summary: 'eigenchip is a research toolkit for reducing polyphonic music to the three or four voices of a simple chip synthesizer, and for comparing different ways of doing it.',
    what: [
      'A piece of music may have dozens of notes sounding at once. A simple chip synthesizer has three or four voices, each playing one note at a time. eigenchip is a research toolkit for the step in between: deciding which notes matter, and comparing different ways of deciding.',
      'It reads MIDI files and, by transcribing them, sound files. It writes songs for the CLIo game engine, so a reduced piece can be played in a terminal game.',
    ],
    research: 'Interchangeable arrangers are compared on a fixed corpus, with symbolic measures of how much melody, bass, harmony and rhythm survive the reduction. Sound files go through interchangeable transcription baselines, which are measured on synthetic recordings of the same corpus. The scores for every arranger on every piece are published with the code.',
    why: 'Reducing music by ear is slow and hard to compare. Measuring what survives makes it possible to say which method keeps the tune, and to give small games music that still sounds like the piece.',
    card: '/media/tools/eigenchip-card.jpg',
    cardAlt: 'eigenchip: reducing music to a few chip voices',
    demo: { label: 'Try it in the browser', href: 'https://eigensoundlab.github.io/eigenchip/' },
    repo: 'https://github.com/eigensoundlab/eigenchip',
    docs: { label: 'Results', href: 'https://github.com/eigensoundlab/eigenchip/blob/HEAD/RESULTS.md' },
    facts: ['Apache-2.0', 'Version 0.11.0', 'Browser and Python 3.8+'],
    version: '0.11.0',
    released: '2026-11-13',
    license: 'Apache-2.0',
    cite: { title: 'eigenchip: reducing music to a few chip voices', year: 2026, cff: 'https://github.com/eigensoundlab/eigenchip/blob/HEAD/CITATION.cff' },
    related: ['sfx-workbench', 'ballistic', 'clio-motion'],
  },
  {
    id: 'sfx-workbench',
    name: 'SFX Workbench',
    group: 'sound',
    tagline: 'A fast workbench for game sound effects, in the browser.',
    summary: 'SFX Workbench is a browser-based workbench for game sound effects: record, edit, stretch, generate, vary, morph, slice and loop, then save WAV files at source quality.',
    what: [
      'Record, cut, reverse, re-pitch, stretch, generate, vary, morph, slice and loop sounds, then save WAV files at the source\'s sample rate and bit depth. It has 23 effects and 51 presets for weapons, devices, movement, inventory, impacts and space.',
      'Everything runs locally in the browser and no audio is uploaded.',
    ],
    research: 'The generators include physical models, where an action such as a hit, a scrape or a roll excites a resonant object of a chosen material and shape. The accents feature analyses the structure of a sound, its attack, body, tail and transients, and adds layers where they belong. The algorithms are described in the DSP notes in the repository.',
    why: 'A game needs many sounds and many variations of each. Doing the whole path in one page, from a recording to a set of finished files, keeps sound design within reach of a small team.',
    card: '/media/tools/sfx-workbench-card.jpg',
    cardAlt: 'SFX Workbench: a fast workbench for game sound effects',
    demo: { label: 'Open the workbench', href: 'https://eigensoundlab.github.io/SFXWorkbench/' },
    repo: 'https://github.com/eigensoundlab/SFXWorkbench',
    docs: { label: 'DSP notes', href: 'https://github.com/eigensoundlab/SFXWorkbench/blob/HEAD/docs/DSP.md' },
    facts: ['Apache-2.0', 'Version 0.9.0', 'Runs in a browser'],
    version: '0.9.0',
    released: '2026-11-05',
    license: 'Apache-2.0',
    cite: { title: 'SFX Workbench', year: 2026, cff: 'https://github.com/eigensoundlab/SFXWorkbench/blob/HEAD/CITATION.cff' },
    related: ['ballistic', 'eigenchip', 'clio-motion'],
  },
];

// Plain links on the hub page for utilities that do not have a card yet.
export const moreTools = [
  { label: 'GM utilities', href: 'https://eryxian.com/Eryxian/', note: 'Eryxian universe utilities for game masters' },
  { label: 'Cardmaker', href: 'https://github.com/eryxgames/cardmaker', note: 'Card maker for Eryxian card games' },
  { label: 'All sources', href: '/github-and-wiki-sources.html', note: 'Repositories and the lore wiki' },
];

export const getTool = (id: string) => tools.find((t) => t.id === id);

export function citation(t: Tool) {
  if (!t.cite) return null;
  const c = t.cite;
  const where = c.doi ? `https://doi.org/${c.doi}` : t.repo;
  const text = `${author.family}, ${author.given[0]}. (${c.year}). ${c.title}${t.version ? ` (Version ${t.version})` : ''} [Computer software]. ${where}`;
  const bibtex = [
    `@software{sandner_${t.id.replace(/-/g, '_')}_${c.year},`,
    `  author  = {${author.family}, ${author.given}},`,
    `  title   = {${c.title}},`,
    `  year    = {${c.year}},`,
    t.version ? `  version = {${t.version}},` : '',
    c.doi ? `  doi     = {${c.doi}},` : '',
    `  url     = {${where}}`,
    `}`,
  ].filter(Boolean).join('\n');
  return { text, bibtex };
}
