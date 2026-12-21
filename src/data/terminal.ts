// The fun terminal on game pages. How to change it: docs/EDITING.md ("Fun terminal").
//
// Every game page gets the same commands, but each game answers them in its own way.
// - `shared` is what every terminal knows. A game's profile only lists what it changes or adds.
// - `about` gives a command its line in `help`. A command without one is a hidden easter egg.
// - info, links, map, log and events are filled in when the site is built, from games.ts,
//   the star map, the progress timeline and events.ts, so they never need editing here.
//
// A line is plain text, or made with one of the colour helpers below:
//   ok('[  OK  ] Hold sealed')   warn('...')   err('...')   info('...')   accent('...')   dim('...')
//   link('  >> Play in your browser', 'https://eryxian.com/CLIo/')
//   ''  is an empty line.

export type Tone = 'text' | 'accent' | 'info' | 'ok' | 'warn' | 'err' | 'dim' | 'rule' | 'bright';
export type Line = string | { text: string; tone?: Tone; href?: string };

const tone = (t: Tone) => (text: string): Line => ({ text, tone: t });
export const accent = tone('accent');
export const info = tone('info');
export const ok = tone('ok');
export const warn = tone('warn');
export const err = tone('err');
export const dim = tone('dim');
export const rule = (width = 28): Line => ({ text: '─'.repeat(width), tone: 'rule' });
export const link = (text: string, href: string): Line => ({ text, tone: 'info', href });

export interface TerminalProfile {
  title: string; // the title bar
  prompt: string; // shown before what the visitor types
  boot: Line[]; // typed out when the terminal starts
  commands: Record<string, Line[]>; // answers that replace or add to the shared ones
  about?: Record<string, string>; // help lines for commands only this game has
  // Which progress timeline entries `log` shows: entries that link to this game's page always count.
  log?: { projects?: string[]; words?: string[] };
}

// ── What every terminal knows ────────────────────────────────────────────────
export const shared: { about: Record<string, string>; commands: Record<string, Line[]>; unknown: Line[][] } = {
  about: {
    info: 'what this is',
    links: 'where to play and read',
    map: 'places on the star map',
    log: 'latest progress',
    events: 'what is on now',
    scan: 'scan the surroundings',
    status: 'system diagnostics',
    cargo: 'cargo and deliveries',
    cards: 'cards in hand',
    deck: 'check the deck',
    coins: 'what is in the purse',
    crew: 'who is aboard',
    lore: 'a fragment from the archives',
    ls: 'list directory',
    whoami: 'current operator',
    screensaver: 'start the screensaver',
    ads: 'a word from our sponsors',
    clear: 'clear the screen',
  },
  commands: {
    scan: [info('SCANNING...'), warn('  New anomaly at 12.4°, 091h, class Ψ-4'), '  Residual chronon signature: 0.0071', ok('  Recommend further observation.')],
    status: [accent('── SYSTEM STATUS ──────────────'), ok('  CPU   ████████░░  82%'), ok('  MEM   █████░░░░░  51%'), err('  FLUX  ███████████ 99% !!'), ok('  HULL  ████████░░  80% nominal')],
    cargo: [warn('No cargo manifest on this node.'), dim('  Try a terminal on a hauler.')],
    crew: ['crew: 1 (you)', dim('  Everyone else is on break. Indefinitely.')],
    deck: ['Deck: not found.', dim('  Is it a card deck or a ship deck? Ask the game.')],
    cards: ['No deck loaded on this node.', dim('  Shuffle noises are simulated.')],
    coins: ['Balance: 0 credits', dim('  The universe runs on IOUs.')],
    lore: [accent('"The Eryxian Gate has no lock,'), ' only those who forget time', ' may pass through it."', dim('  Fragment Σ-12, Archives of Ω')],
    ls: ['total 5', info('drwxr-x  chronicles/    the recorded ages'), info('drwxr-x  artifacts/     recovered technology'), ok('-rw-r--  manifest.txt   sector manifest'), warn('-rw-r--  anomaly.log    ongoing readings'), err('-r-----  classified     [ACCESS DENIED]')],
    whoami: [warn('operator: UNKNOWN'), 'clearance: DELTA-3 (provisional)', err('origin: unverified')],
    // Answered by src/terminal-fx when it has loaded; these lines are what shows if it has not.
    screensaver: [dim('The screensaver is still loading. Try again in a moment.')],
    ads: [dim('No sponsors on this node.')],
    glitch: [dim('Nothing to see. Everything is working perfectly.')],
    uptime: ['Session uptime: calculating...', err('Ship time: [REDACTED]'), dim('Earth time: irrelevant')],
    neofetch: [accent('       .    .     .  '), accent('    .   *  Eryxian OS'), ok('  .      OS   : EryxOS v0.9.1a'), ok('     .   Kern : quantum-6.1.4'), ok('  *      Shell: eryx-sh 3.2'), ok('    .    GPU  : void-render'), ok('         RAM  : ∞ / ∞ (warped)')],
    'sudo rm -rf /': [err('Whoa. Bold.'), warn('Permission denied. (Nice try.)')],
    'sudo rm -rf /*': [err('...'), warn('You are still here.'), ok('The universe is still here.'), dim('Consider this a lesson.')],
  },
  // One is picked at random when a command is not known.
  unknown: [
    [err('Command not found. Try: help')],
    [dim('Unknown input. The void stares back.')],
    [err('[ERR] Signal unrecognised.'), 'Try: help'],
    [dim('This sector has no record of that.')],
  ],
};

// ── One profile per game, keyed by the id in games.ts ────────────────────────
export const profiles: Record<string, TerminalProfile> = {
  'eryxian-tcg': {
    title: 'eryx-terminal: Eryxia relay, the Ballast',
    prompt: 'scav@eryxia ~$ ',
    log: { projects: ['tcg'] },
    boot: [
      { text: 'ERYXIAN OS  v0.9.1-alpha', tone: 'accent' }, rule(),
      dim('Booting field relay...'),
      ok('[  OK  ] Deck vault'),
      ok('[  OK  ] Faction registry: 3 found'),
      warn('[ WARN ] Ballast debris in orbit'),
      ok('[  OK  ] Beta uplink'),
      '',
      info('CONTACT: ERYXIA  (GW Orionis, 1,330 ly)'),
      '  Suns       : Athe, Nyx, Khao',
      err('  Season     : Nyx, chaos cycle rising'),
      '',
      dim('Type help. Type info.'), rule(),
    ],
    commands: {
      deck: [accent('── DECK: HUMANS ───────────────'), ok('  30/30 cards, full and legal'), '  Units 18 · Tactics 8 · Heroes 4', dim('  Last shuffled: just now')],
      cards: [accent('── HAND ───────────────────────'), ok('  Scout Drone        cost 1'), warn('  Field Medic        cost 2'), info('  Collective Walker  cost 5'), err('  Gastropoid Larva   cost 0, why'), dim('  Deck: 26 left. Discard: 1.')],
      coins: [accent('── WALLET ─────────────────────'), '  Scrap      : 1,240', '  Relic dust : 17', warn('  Beta coins : not real, do not trade them'), dim('  Shop       : the Codex is free to browse')],
      cargo: [accent('── SUPPLY LINE: EARTH → ERYXIA ──'), '  Next delivery     : expected in 110 years', '  Personnel rotation: expected in 12.5 years', warn('  Spare parts       : scavenge locally'), dim('  Complaints        : file with the Ballast')],
      scan: [info('SCANNING THE BALLAST...'), warn('  Hostile signatures: 4 (Collective)'), '  Ancient ruins     : 1, sealed', err('  Gastropoid        : too close'), ok('  Recommend: play a defence card.')],
      status: [accent('── OUTPOST STATUS ─────────────'), ok('  SHIELDS ███████░░░  70%'), ok('  DECK   ██████████ 30/30'), warn('  MORALE ████░░░░░░  41%'), err('  COFFEE ░░░░░░░░░░   0% !!')],
      crew: ['Factions on the planet:', warn('  Humans         frail scientist-scavengers'), ok('  Eryxians       heirs of an ancient race'), info('  The Collective hardened military outposts'), dim('  Unbound        nobody knows where they stand')],
      lore: [accent('"Leave the ruins sealed.'), ' Whatever built them is not gone,', ' only asleep."', dim('  Outpost log, Nyx Season')],
      ls: ['total 4', info('drwxr-x  decks/         humans, eryxians, collective'), info('drwxr-x  codex/         every card and its notes'), ok('-rw-r--  beta.key       round 1, open now'), err('-r-----  ancients/      [ACCESS DENIED]')],
      whoami: [warn('operator: scavenger, unranked'), 'deck: unregistered', ok('beta access: ask on Discord')],
      draw: [ok('You draw a card...'), warn('  It is a gastropoid. It is drawing you.')],
    },
  },

  'eryxian-ttrpg': {
    title: 'eryx-terminal: GM screen',
    prompt: 'gm@eryxia ~$ ',
    log: { projects: ['ttrpg'] },
    boot: [
      { text: 'ERYXIAN OS  v0.9.1-alpha', tone: 'accent' }, rule(),
      dim('Loading campaign...'),
      ok('[  OK  ] Xenotikon'),
      ok('[  OK  ] Equipment catalog'),
      warn('[ WARN ] Forge in prototype'),
      ok('[  OK  ] Dice'),
      '',
      info('SESSION ZERO, ERYXIA'),
      '  Players : waiting',
      '  Snacks  : insufficient',
      '',
      dim('Type help. Type info.'), rule(),
    ],
    commands: {
      deck: [accent('── DECK: GM ENCOUNTERS ────────'), '  42 encounters, 3 marked "unfair"', warn('  The GM swears they are fair.')],
      cards: [accent('── TCG CARDS AT THE TABLE ─────'), '  Compatible with Eryxian TCG cards.', ok('  Drawn for loot: Plasma Cutter'), warn('  Drawn for the GM: an encounter'), dim('  Do not let the GM see your hand.')],
      coins: [accent('── PARTY PURSE ────────────────'), '  Credits : 340', '  Barter  : 3 salvage, 1 suspicious egg', dim('  Split evenly, argued forever.')],
      cargo: [accent('── EXPEDITION SUPPLIES ───────'), '  Rations        : 6 days', '  Med-gel        : 2 doses', warn('  Weight         : over the limit, again'), dim('  Next resupply  : when the GM says so')],
      scan: [info('ROLLING PERCEPTION...'), ok('  d20: 17. You notice tracks.'), warn('  They are large.'), err('  They are fresh.')],
      status: [accent('── PARTY STATUS ───────────────'), ok('  HP      ████████░░  80%'), warn('  SANITY  █████░░░░░  50%'), ok('  XP      ███░░░░░░░  30%'), err('  LUCK    █░░░░░░░░░  never enough')],
      crew: ['Party:', '  1 scientist, 1 scavenger, 1 soldier', dim('  and whoever the dice bring')],
      lore: [accent('"Catalogue it before it catalogues you."'), dim('  Xenotikon, preface')],
      ls: ['total 3', info('drwxr-x  xenotikon/     lifeforms and how to build them'), info('drwxr-x  equipment/     weapons, upgrades, artifacts'), ok('-rw-r--  forge.app      character generator (prototype)')],
      whoami: [warn('operator: game master'), 'clearance: absolute', dim('mercy: optional')],
      roll: [ok('d20: 20. Critical. Describe it.')],
    },
    about: { roll: 'roll a die' },
  },

  'eryxian-civilizations': {
    title: 'eryx-terminal: council chamber',
    prompt: 'envoy@eryxia ~$ ',
    log: { words: ['Civilizations'] },
    boot: [
      { text: 'ERYXIAN OS  v0.9.1-alpha', tone: 'accent' }, rule(),
      dim('Convening council...'),
      ok('[  OK  ] Treaties'),
      ok('[  OK  ] Trade routes'),
      warn('[ WARN ] Print and play drafts in progress'),
      '',
      info('ERYXIAN TRILOGY, PART 2'),
      '  Factions seated : 3',
      err('  Agreements      : 0'),
      '',
      dim('Type help. Type info.'), rule(),
    ],
    commands: {
      deck: [accent('── DECK: COUNCIL AGENDA ───────'), '  12 motions, 0 passed', warn('  Motion 7: "stop adding motions"')],
      cards: [accent('── COUNCIL HAND ───────────────'), ok('  Treaty of Ore'), warn('  Border Dispute'), info('  Relic Exchange'), err('  Betrayal (hold until the right moment)')],
      coins: [accent('── TREASURY ───────────────────'), '  Humans     : 2,100 marks', '  Eryxians   : paid in relics', '  Collective : classified', warn('  Debts between factions: older than the factions')],
      cargo: [accent('── TRADE LEDGER ──────────────'), '  Ore      → Collective   in transit', '  Relics   → Eryxians     held at customs', warn('  Grain    → Humans       late by one era'), dim('  Disputes : 47, rising')],
      scan: [info('SCANNING BORDERS...'), warn('  Border incidents: 3'), '  Envoys missing  : 1', ok('  Recommend: another council meeting.')],
      status: [accent('── CIVILIZATION STATUS ────────'), ok('  POPULATION ███████░░░'), ok('  SCIENCE    █████░░░░░'), warn('  STABILITY  ███░░░░░░░'), err('  PATIENCE   █░░░░░░░░░')],
      crew: ['Seated at the council:', warn('  Humans'), ok('  Eryxians'), info('  The Collective'), dim('  One empty chair. Nobody mentions it.')],
      lore: [accent('"Every empire on Eryxia was built on a ruin,'), ' and every ruin was an empire."', dim('  Council records')],
      whoami: [warn('operator: envoy, unaccredited'), 'immunity: pending', dim('next audience: next era')],
    },
  },

  cargo: {
    title: 'cargo-terminal: Hauler Hansa, bridge',
    prompt: 'captain@hauler ~$ ',
    log: { words: ['Cargo'] },
    boot: [
      { text: 'HANSA SHIP OS  v2.4', tone: 'accent' }, rule(),
      dim('Waking the hauler...'),
      ok('[  OK  ] Reactor'),
      ok('[  OK  ] Cargo modules: 6 docked'),
      warn('[ WARN ] Module 4 seal leaking'),
      ok('[  OK  ] Nav charts'),
      '',
      info('DOCKED: OMEGA XIV  (Tau Ceti, 11.9 ly)'),
      '  Fuel    : 64%',
      '  Credits : 12,880',
      err('  Debt    : yes'),
      '',
      dim('Type help. Try cargo.'), rule(),
    ],
    commands: {
      deck: [accent('── DECK 2, LOWER HOLD ─────────'), err('  Infested: bugrats, 40+ and breeding'), warn('  Cable chewed in 3 places'), '  Cat dispatched. Cat outnumbered.', dim('  Recommend: vent the deck, or sell to a lab.')],
      cards: [accent('── CREW CARD GAME, MESS DECK ──'), '  Engineer has a full house.', '  Cook (former) is still dealing.', warn('  Pot: tomorrow\'s shift'), dim('  The cat has not folded once.')],
      coins: [accent('── SHIP ACCOUNT ───────────────'), ok('  Credits      : 12,880'), '  Hansa share  : 8%', err('  Loan payment : due on docking'), dim('  Fuel is not free, sadly.')],
      cargo: [accent('── CARGO HOLD ─────────────────'), '  M1  Water ice         40 t', '  M2  Machine parts     12 t', '  M3  Medical supplies   6 t', warn('  M4  Synthesis seeds   leaking'), dim('  M5  [empty]'), err('  M6  Unlabelled crate  do not open')],
      scan: [info('SCANNING LANES...'), '  Traffic   : 3 haulers, 1 patrol', warn('  Debris    : heavy, Omega XIV disk'), err('  Pirates   : probably'), ok('  Best route: through Ancient Ruins Alpha')],
      status: [accent('── SHIP STATUS ────────────────'), ok('  HULL    ████████░░  80%'), ok('  FUEL    ██████░░░░  64%'), warn('  MODULE4 ███░░░░░░░  leaking'), ok('  MORALE  ███████░░░  paid on time')],
      crew: ['Crew of the hauler:', '  captain   you', '  engineer  asleep', '  cook      fired', dim('  cat       in command, unofficially')],
      market: [accent('── OMEGA XIV MARKET ───────────'), ok('  Water ice       buy  120'), warn('  Machine parts   sell 840  ▲'), '  Medical         sell 1,210', err('  Relics          not traded here')],
      lore: [accent('"A captain is a ship\'s memory.'), ' The hull is replaced plank by plank,', ' the record stays."', dim('  Hauler Hansa charter')],
      ls: ['total 4', info('drwxr-x  logs/          a captain\'s record'), info('drwxr-x  charts/        planets, outposts, stations'), ok('-rw-r--  manifest.txt   what you are carrying'), err('-r-----  crate_m6       [DO NOT OPEN]')],
      whoami: [warn('operator: merchant captain'), 'ranks: carried over from Cargo 1', ok('record: intact')],
      'open crate': [err('You open the unlabelled crate.'), warn('  It is full of smaller unlabelled crates.')],
    },
    about: { market: 'prices at this station' },
  },

  'gordian-moon': {
    title: 'gordian-terminal: Fer of the Fers',
    prompt: 'speaker@fer ~$ ',
    log: { words: ['Gordian'] },
    boot: [
      { text: 'HOLD LEDGER  (iron edition)', tone: 'accent' }, rule(),
      dim('Opening the ledger...'),
      ok('[  OK  ] Iron'),
      warn('[ WARN ] This terminal is cleverer than iron'),
      err('[ FAIL ] It will not last'),
      '',
      info('HOLD: FER OF THE FERS'),
      '  Season   : 7 of 24',
      '  Sky      : Gord rising',
      warn('  Notice   : growing'),
      '',
      dim('Type help. Read the sky.'), rule(),
    ],
    commands: {
      deck: [accent('── WORLDSHIP DECK, BELOW THE HOLD ──'), '  Walls of something older than iron', err('  The terminal refuses to look further'), dim('  The elders say there is no deck.')],
      cards: [accent('── TELLING CARDS ──────────────'), '  The Iron Hand    work holds', '  The Open Sky     knowing grows', warn('  The Nearing      notice grows'), dim('  Drawn by the elders each season.')],
      coins: [accent('── HOLD PURSE ─────────────────'), '  Iron rings : 312', '  Grain owed : 40 measures', dim('  Coins cleverer than iron: none, for good reason.')],
      cargo: [accent('── HOLD STORES ────────────────'), '  Grain      ████████░░', '  Iron       ██████████', warn('  Timber     ███░░░░░░░'), err('  Machines   ░░░░░░░░░░  failed, as usual')],
      scan: [info('READING THE SKY...'), '  Er Prime and Er Minor in the west', '  Gord fills a third of the sky', warn('  Something answered the last signal fire')],
      status: [accent('── HOLD STATUS ────────────────'), ok('  HOUSEHOLDS ███████░░░  7 at work'), ok('  KNOWING    ████░░░░░░  first age'), warn('  NOTICE     ██████░░░░  watched'), err('  THIS TERMINAL  ██░░░░░░  failing')],
      sky: [info('THE SKY OVER FER'), '  Gord: a banded giant, very near', '  Er Prime, Er Minor: two suns, one slow dance', dim('  Under it all: the moon is older than it looks')],
      crew: ['Households of the hold:', '  smiths, farmers, readers of the sky', dim('  and one who keeps asking about the machines')],
      lore: [accent('"Iron works here.'), ' Anything cleverer than iron does not,', ' for long."', dim('  Saying of the holds')],
      ls: ['total 3', info('drwxr-x  households/    who works what'), ok('-rw-r--  ledger.txt     stores and seasons'), err('-r-----  below/         [the moon does not say]')],
      whoami: [warn('operator: speaker for the hold'), 'clearance: whatever the elders allow', dim('lifespan of this terminal: short')],
    },
    about: { sky: 'read the sky' },
  },

  clio: {
    title: 'clio-terminal: game engine',
    prompt: 'player@clio ~$ ',
    log: { words: ['CLIo'] },
    boot: [
      { text: 'CLIo ENGINE', tone: 'accent' }, rule(),
      dim('Loading...'),
      ok('[  OK  ] Screen layer'),
      ok('[  OK  ] Chiptune sound'),
      ok('[  OK  ] CLIo Motion'),
      warn('[ WARN ] Multiplayer planned'),
      '',
      info('GAMES FOUND: 5'),
      '  RØØTLESS, IRONLID, The Hollow,',
      '  Derelict, Erebus: Last Watch',
      '',
      dim('Type help. Try run rootless.'), rule(),
    ],
    commands: {
      deck: [accent('── DERELICT: UPPER DECK ───────'), warn('  Lights out, hatch jammed'), '  Hint: the crowbar is in the galley', dim('  Card deck? Try The Hollow, deck mode.')],
      cards: [accent('── THE HOLLOW: DECK MODE ──────'), ok('  Strike     2 damage'), info('  Guard      block 3'), warn('  Fireball   mage only'), dim('  Every fight is a card battle in deck mode.')],
      coins: [accent('── INSERT COIN ────────────────'), '  Credits: 03', ok('  CLIo is free. Keep your coins.'), dim('  Badges that carry to other games: planned.')],
      cargo: [accent('── DERELICT: CARGO BAY ────────'), '  Crates   : 14, mostly empty', warn('  Lights   : flickering'), err('  Something: moving between them')],
      scan: [info('SCANNING E1M1: BOOT SECTOR...'), err('  Monsters : 6'), ok('  Health   : 2 packs'), warn('  Exit     : behind the monsters, naturally')],
      status: [accent('── ENGINE STATUS ──────────────'), ok('  FPS     ██████████  as many as a terminal can'), ok('  SOUND   ████████░░  4 chip voices'), ok('  DEPS    ██████████  just Python')],
      crew: ['Party in The Hollow:', '  warrior, rogue, mage', dim('  pick one; rogue mode gives you one life')],
      games: [info('Games in CLIo:'), '  rootless   first-person shooter', '  ironlid    motion demo', '  hollow     dungeon crawler', '  derelict   text adventure', '  erebus     terminals demo'],
      'run rootless': [ok('Launching RØØTLESS...'), link('  >> open the browser build', 'https://eryxian.com/CLIo/')],
      lore: [accent('"You step, the monsters step.'), ' Think before you step."', dim('  RØØTLESS, loading screen')],
      ls: ['total 4', info('drwxr-x  games/         5 games'), info('drwxr-x  songs/         chip tunes from eigenchip'), ok('-rwxr-x  clio.py        the engine'), warn('-rw-r--  multiplayer    planned')],
      whoami: [warn('operator: player one'), 'high score: not yet', ok('terminal: perfect for this')],
    },
    about: { games: 'list the games', 'run rootless': 'start the shooter' },
  },
};

// Used for a game with no profile yet.
export const fallbackProfile: TerminalProfile = {
  title: 'eryx-terminal: sector Ω-7',
  prompt: 'eryx@ω7 ~$ ',
  boot: [
    { text: 'ERYXIAN OS  v0.9.1-alpha', tone: 'accent' }, rule(),
    dim('Booting subsystems...'),
    ok('[  OK  ] Stellar cartography'),
    ok('[  OK  ] Quantum drive interface'),
    warn('[ WARN ] Dark matter readings high'),
    '',
    dim('Type help. Type info.'), rule(),
  ],
  commands: {},
};
