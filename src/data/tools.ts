// Tools and research. One entry here makes one info card page at /tools/<id>/ and one card on /tools/.
// How to add or change a tool is described in docs/EDITING.md ("Tools").

export interface ToolLink { label: string; href: string }

export interface Tool {
  id: string; // address: /tools/<id>/ (do not change after the page has been shared)
  name: string;
  group: 'game' | 'sound' | 'productivity' | '3d';
  tagline: string; // one line, shown under the name and on the hub card
  summary: string; // one or two sentences for search engines and link previews
  what: string[]; // what it is, one or two short paragraphs
  research: string; // the research behind it, one short paragraph
  why?: string; // why this matters, one short paragraph
  card: string; // preview image, 1200 x 630, JPG or PNG, in public/media/tools/
  cardAlt: string;
  shot?: { src: string; alt: string; width: number; height: number; caption?: string }; // screenshot or GIF
  video?: { id: string; title: string }; // YouTube clip
  demo?: ToolLink; // main button: a live demo or the download page
  os?: string; // where it runs, for search engines; a web browser when left out
  repo: string;
  docs?: ToolLink;
  facts: string[]; // short labels: licence, version, where it runs
  version?: string;
  released?: string; // YYYY-MM-DD
  license?: string;
  cite?: { title: string; year: number; cff?: string; doi?: string; given?: string }; // shown as "How to cite"
  related: string[]; // ids of other tools
}

export const toolGroups: { id: Tool['group']; title: string; intro: string; home?: ToolLink; homeNote?: string }[] = [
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
    homeNote: 'where the sound research is collected',
  },
  {
    id: 'productivity',
    title: 'Productivity tools',
    intro: 'Tools that keep a growing project in order: assets, Unity projects and open documents.',
  },
  {
    id: '3d',
    title: '3D research and Blender add-ons',
    intro: 'Research on clean quad meshes, procedural surfaces and PBR materials, released as Blender extensions and open code.',
    home: { label: 'sandner.art', href: 'https://sandner.art' },
    homeNote: 'where the work on techniques for art and science is collected',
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
  {
    id: 'kurator',
    name: 'Kurator',
    group: 'productivity',
    tagline: 'A fast, local asset manager for artists and game developers.',
    summary: 'Kurator is a fast, local asset manager for artists, game developers and researchers. Browse, tag, sort and move thousands of pictures, textures, 3D models and sounds while every file keeps its original date and metadata.',
    what: [
      'Browse thousands of sketches, renders, icons, textures and sounds, then tag, sort and move them comfortably. Every file keeps its original date and metadata, and moving, copying, renaming and deleting can be undone.',
      'It previews art files, vector files, documents, video, sounds with a waveform, loudness, tempo and key, and 3D models with UV layout, texel density and mesh checks. There is a desktop app for Windows, macOS and Linux, and everything stays on your computer.',
    ],
    research: 'Kurator is built for collections that are also research material: scans, recordings and pictures that must stay traceable. Tags are written to XMP sidecars, each file can carry its source, author and licence, and lists of files can be exported with SHA-256 checksums and verified later. Sounds go to SFX Workbench and come back as new files that remember what they were made from.',
    why: 'A game needs thousands of files from many tools. Knowing where each one came from, and finding it again, saves more time than any single editor.',
    card: '/media/tools/kurator-card.jpg',
    cardAlt: 'Kurator: a fast, local asset manager for artists and game developers',
    demo: { label: 'Download', href: 'https://github.com/eigensoundlab/kurator/releases/latest' },
    os: 'Windows, macOS, Linux',
    repo: 'https://github.com/eigensoundlab/kurator',
    docs: { label: 'Docs', href: 'https://github.com/eigensoundlab/kurator#readme' },
    facts: ['Apache-2.0', 'Version 0.21 (alpha)', 'Windows, macOS, Linux'],
    version: '0.21.0',
    released: '2026-12-01',
    license: 'Apache-2.0',
    cite: { title: 'Kurator', year: 2026, doi: '10.5281/zenodo.24717200', cff: 'https://github.com/eigensoundlab/kurator/blob/HEAD/CITATION.cff' },
    related: ['sfx-workbench', 'project-navigator', 'krita-open-documents-manager'],
  },
  {
    id: 'project-navigator',
    name: 'Project Navigator',
    group: 'productivity',
    tagline: 'Fast movement through a Unity project.',
    summary: 'Project Navigator is a Unity editor package for moving through a project quickly: pinned, frequent and recent folders and files, pinned scene objects, colors and notes, back and forward navigation and a quick-jump search.',
    what: [
      'Pinned, frequent and recent folders and files, pinned scene objects, colors and notes for folders, files and GameObjects, back and forward navigation, pinned editor tools and windows with a window switcher, a popup at the cursor and a quick-jump search.',
      'It is editor-only. Nothing is written into the Assets folder or into .meta files, so it is safe to add to a project under version control.',
    ],
    research: 'It starts working immediately and records the folders you browse even while its window is closed, so the frequent and recent lists reflect how the project is really used.',
    card: '/media/tools/project-navigator-card.jpg',
    cardAlt: 'Project Navigator: fast movement through a Unity project',
    shot: { src: '/media/tools/project-navigator.webp', alt: 'Project Navigator window in Unity with pinned folders and files marked by colors', width: 600, height: 300 },
    demo: { label: 'Releases', href: 'https://github.com/eigensoundlab/project-navigator/releases' },
    os: 'Unity 6.6 or newer',
    repo: 'https://github.com/eigensoundlab/project-navigator',
    docs: { label: 'Install guide', href: 'https://github.com/eigensoundlab/project-navigator#install' },
    facts: ['Apache-2.0', 'Version 0.5.2', 'Unity 6.6 or newer'],
    version: '0.5.2',
    released: '2026-10-31',
    license: 'Apache-2.0',
    related: ['kurator', 'krita-open-documents-manager', 'map-location-editor'],
  },
  {
    id: 'krita-open-documents-manager',
    name: 'Krita Open Documents Manager',
    group: 'productivity',
    tagline: 'A Krita docker for working with many open files at once.',
    summary: 'Krita Open Documents Manager is a docker for Krita that lists every open document with a thumbnail, so you can jump between them and save or close several in one step.',
    what: [
      'See all open documents in one list with thumbnails, jump between them, and save or close several in one step. Unsaved files are marked, and a filter box narrows the list by name.',
      'Color marks keep the files you are actually working on together, the mouse back and forward buttons step through them, and sessions save a set of open files under a name to reopen later.',
    ],
    research: 'The docker is made for sessions with many files open at once. Marks are remembered per file between sessions, and the list can be sorted by name, recent use or by hand.',
    card: '/media/tools/krita-open-documents-manager-card.jpg',
    cardAlt: 'Krita Open Documents Manager: a Krita docker for working with many open files at once',
    os: 'Krita 5',
    repo: 'https://github.com/sandner-art/krita-open-documents-manager',
    docs: { label: 'Install guide', href: 'https://github.com/sandner-art/krita-open-documents-manager#readme' },
    facts: ['GPL-3.0', 'Krita 5'],
    license: 'GPL-3.0-or-later',
    related: ['kurator', 'project-navigator'],
  },
  {
    id: 'rqmesh',
    name: 'RQMesh for Blender',
    group: '3d',
    tagline: 'Structure-aware quad simplification, pole fixing and retopology.',
    summary: 'RQMesh for Blender is an extension for structure-aware quad simplification, pole fixing and retopology that works with the edge flow a mesh already has.',
    what: [
      'RQMesh works with the edge flow your mesh already has. It simplifies by removing whole rings of quads, so the result stays all quads and the loops around eyes, mouths and joints are kept. It fixes poles, and it recovers the exact base cage of a mesh that was subdivided and applied.',
      'It also makes UV maps and wear masks from the structure of the model, rigs hard-surface models from their parts, and offers full quad remeshing for sculpts and scans. Every tool keeps the rig and the vertex groups.',
    ],
    research: 'The add-on is built on the rqmesh library, which analyses what kind of mesh it is given before changing it. That analysis drives the tools: which rings isolate a feature, which loops a joint needs to bend, and whether a mesh is still a subdivided grid that can be turned back into its cage.',
    why: 'Game models need lower levels of detail that still deform well. Removing rings and keeping the loops that matter gives LODs that stay clean quads.',
    card: '/media/tools/rqmesh-card.jpg',
    cardAlt: 'RQMesh for Blender: structure-aware quad simplification, pole fixing and retopology',
    demo: { label: 'Releases', href: 'https://github.com/sandner-art/rqmesh-blender/releases' },
    os: 'Blender 4.2 or newer',
    repo: 'https://github.com/sandner-art/rqmesh-blender',
    docs: { label: 'Workflow guide', href: 'https://github.com/sandner-art/rqmesh-blender/blob/HEAD/docs/WORKFLOW.md' },
    facts: ['GPL-3.0', 'Version 0.2.0', 'Blender 4.2 or newer'],
    version: '0.2.0',
    released: '2026-11-28',
    license: 'GPL-3.0-or-later',
    related: ['quadwork', 'quadplate', 'grit'],
  },
  {
    id: 'quadwork',
    name: 'Quadwork',
    group: '3d',
    tagline: 'Quad-clean primitives and quad-preserving mesh operators for Blender.',
    summary: 'Quadwork is a Blender extension that keeps meshes made of quads while modelling: quad-clean primitives, bevels, holes, cuts, slices and booleans, with a report on what each operation adds.',
    what: [
      'Quadwork keeps meshes made of quads while you model. It has quad-clean primitives, bevels, holes, cuts, plane slices, bulges and booleans whose intersection seams are rebuilt as bands of quads.',
      'Quadwork is a working title and the name may change.',
    ],
    research: 'Every operation reports the poles and non-quads it adds, as green, amber or red. A test suite that runs without the interface compares every operator with Blender\'s stock tools, and the research renders in the repository show the results side by side.',
    why: 'Quads subdivide and deform predictably. Keeping them through cuts and booleans removes most of the cleanup that hard-surface modelling usually needs.',
    card: '/media/tools/quadwork-card.jpg',
    cardAlt: 'Quadwork: quad-clean primitives and quad-preserving mesh operators for Blender',
    shot: { src: '/media/tools/quadwork.webp', alt: 'Eight test shapes comparing Blender\'s stock bevel, inset, bridge and cap with Quadwork\'s all-quad results', width: 1400, height: 788, caption: 'Stock Blender operators above, Quadwork below.' },
    demo: { label: 'Releases', href: 'https://github.com/sandner-art/quadwork/releases' },
    os: 'Blender 5.2 or newer',
    repo: 'https://github.com/sandner-art/quadwork',
    docs: { label: 'Docs', href: 'https://github.com/sandner-art/quadwork#readme' },
    facts: ['GPL-3.0', 'Version 0.6.1', 'Blender 5.2 or newer'],
    version: '0.6.1',
    released: '2026-12-06',
    license: 'GPL-3.0-or-later',
    cite: { title: 'Quadwork: quad-clean primitives and quad-preserving mesh operators for Blender', year: 2026, given: 'Dan', cff: 'https://github.com/sandner-art/quadwork/blob/HEAD/CITATION.cff' },
    related: ['rqmesh', 'quadplate', 'grit'],
  },
  {
    id: 'quadplate',
    name: 'QuadPlate',
    group: '3d',
    tagline: 'Parametric quad-clean panels and plating on any surface.',
    summary: 'QuadPlate is a Blender extension that builds hard-surface panels, plating, pipes and railings as clean quad meshes on any surface, and prepares them for a game-asset pipeline.',
    what: [
      'QuadPlate builds hard-surface panels with their body, rims, steps and bolts as clean quad meshes. Place them flat, on a face selection, or wrapped onto another object. Patterns lay out many panels at once and stay editable.',
      'It also builds tubes, exhausts, pods, pipes that hug the surface and railings, and it prepares the result for games with a watertight check, UVs, IDs, LODs and FBX or glTF export.',
    ],
    research: 'The panels stay parametric, and the elements can be unioned with their surface into one watertight, quad-dominant mesh. UV seams are placed automatically and overlaps are repaired.',
    why: 'Ships and stations need a lot of plating. Building it by rule keeps the detail consistent across a fleet and keeps it editable until export.',
    card: '/media/tools/quadplate-card.jpg',
    cardAlt: 'QuadPlate: parametric quad-clean panels and plating on any surface',
    shot: { src: '/media/tools/quadplate.webp', alt: 'Pipes with clamps and a junction following a curved surface, made with QuadPlate', width: 1100, height: 785, caption: 'Pipes with clamps and a junction on a curved surface.' },
    demo: { label: 'Releases', href: 'https://github.com/sandner-art/quadplate/releases' },
    os: 'Blender 5.2 or newer',
    repo: 'https://github.com/sandner-art/quadplate',
    docs: { label: 'Docs', href: 'https://github.com/sandner-art/quadplate#readme' },
    facts: ['GPL-3.0', 'Version 0.12.0', 'Blender 5.2 or newer'],
    version: '0.12.0',
    license: 'GPL-3.0-or-later',
    related: ['quadwork', 'grit', 'rqmesh'],
  },
  {
    id: 'grit',
    name: 'Grit',
    group: '3d',
    tagline: 'Procedural surface wear for Blender, with a PBR bake for game engines.',
    summary: 'Grit is a Blender extension for procedural surface wear: edge wear, rust, grime, decals, pipe trims and greebles, with a PBR bake for Unreal, Unity and Godot.',
    what: [
      'Grit builds layered materials from regular Blender nodes, in object space, so most of it needs no UVs. One click gives a painted, chipped, dirty hard-surface material, and more layers stack on top. Decals are projected from an Empty you can move.',
      'For game assets, Grit unwraps, bakes the result to texture sets named and packed for Unreal, Unity or Godot, and leaves an export-ready copy of the mesh.',
    ],
    research: 'The materials are built from regular Blender nodes in object space, so the wear follows the object and not a UV layout. Because the layers are ordinary nodes, each one can be opened, changed and reused, and the bake turns the result into textures a game engine can load.',
    why: 'Worn surfaces tell where a machine has been. Making them by rule means a whole set of props can share one history.',
    card: '/media/tools/grit-card.jpg',
    cardAlt: 'Grit: procedural surface wear for Blender',
    shot: { src: '/media/tools/grit.webp', alt: 'A crate with a sci-fi hull material and four decals beside a rusted drum, both made with Grit', width: 1100, height: 620, caption: 'A crate with the Sci-Fi Hull preset and four decals, and a drum with Rusted Industrial.' },
    demo: { label: 'Releases', href: 'https://github.com/sandner-art/grit/releases' },
    os: 'Blender 4.5 LTS or newer',
    repo: 'https://github.com/sandner-art/grit',
    docs: { label: 'Docs', href: 'https://github.com/sandner-art/grit#readme' },
    facts: ['GPL-3.0', 'Version 0.9.0', 'Blender 4.5 LTS or newer'],
    version: '0.9.0',
    license: 'GPL-3.0-or-later',
    related: ['quadplate', 'pbr-experiments', 'quadwork'],
  },
  {
    id: 'pbr-experiments',
    name: 'PBR Experiments',
    group: '3d',
    tagline: 'Material maps from one painted or rendered picture.',
    summary: 'PBR Experiments holds the training, evaluation and tools for networks that estimate normals, albedo, glow, metal, roughness and AO from one painted or rendered picture.',
    what: [
      'Training, evaluation and tools for the networks behind the Texture Map Generator for Unity: normals, albedo, glow, metal, roughness, AO and more from one painted or rendered picture.',
      'You train on your own GPU, compare models on fixed test sets and on your own art, and look at the results as lit PBR materials, two models side by side.',
    ],
    research: 'Models are compared on fixed test sets, so a change in training can be measured instead of judged by eye. The code, the viewer and small reference models are in the repository, and trained models are published as releases.',
    why: 'Painted 2D art has no material information. Estimating it lets 2D art react to light.',
    card: '/media/tools/pbr-experiments-card.jpg',
    cardAlt: 'PBR Experiments: material maps from one painted or rendered picture',
    os: 'Windows, Linux, macOS',
    repo: 'https://github.com/sandner-art/pbr-experiments',
    docs: { label: 'Docs', href: 'https://github.com/sandner-art/pbr-experiments#readme' },
    facts: ['Apache-2.0', 'Python and PyTorch'],
    license: 'Apache-2.0',
    related: ['grit', 'kurator'],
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
  const given = c.given ?? author.given;
  const text = `${author.family}, ${given[0]}. (${c.year}). ${c.title}${t.version ? ` (Version ${t.version})` : ''} [Computer software]. ${where}`;
  const bibtex = [
    `@software{sandner_${t.id.replace(/-/g, '_')}_${c.year},`,
    `  author  = {${author.family}, ${given}},`,
    `  title   = {${c.title}},`,
    `  year    = {${c.year}},`,
    t.version ? `  version = {${t.version}},` : '',
    c.doi ? `  doi     = {${c.doi}},` : '',
    `  url     = {${where}}`,
    `}`,
  ].filter(Boolean).join('\n');
  return { text, bibtex };
}
