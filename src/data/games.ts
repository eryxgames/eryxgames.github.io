// One entry per project. Each becomes a card on the home page and /games/, and a page at /games/<id>/.
// Add a link by adding a { label, href } entry; leave links out until they exist.
export type Status = 'beta' | 'playable' | 'early' | 'dev';

export interface Game {
  id: string;
  name: string;
  status: Status;
  statusLabel: string;
  tagline: string;
  summary: string;
  body: string[];
  features?: { label: string; title: string; text: string }[];
  image?: { src: string; alt: string };
  // Up to two more pictures. With these, the spotlight card and the game page show a slow slideshow.
  slides?: { src: string; alt: string }[];
  // Screenshots, shown on the game page and in the press kit. Prepare each with `npm run add-image`.
  screenshots?: { src: string; alt: string }[];
  // YouTube videos, shown on the game page and in the press kit. `id` is the part after "v=" in the address.
  videos?: { id: string; title: string; poster?: string }[];
  ascii?: string;
  asciiColor?: string;
  terminal?: boolean;
  platforms?: string[];
  genre: string;
  links: { label: string; href: string; primary?: boolean }[];
  related?: { label: string; href: string; note?: string }[];
  universe: string;
}

export const statusColor: Record<Status, string> = {
  beta: 'var(--ok)',
  playable: 'var(--ok)',
  early: 'var(--warn)',
  dev: 'var(--warn)',
};

export const games: Game[] = [
  {
    id: 'eryxian-tcg',
    name: 'Eryxian TCG',
    status: 'beta',
    statusLabel: 'Beta · open now',
    tagline: 'A strategic deckbuilding card game of cosmic horror.',
    summary:
      'A strategic deckbuilding card game of cosmic horror. Build a deck for your faction and play solo, arena and adventure modes, on phone, tablet and desktop. Print and play drafts, developed together with the Eryxian TTRPG, let you try it at the table.',
    body: [
      'Eryxian TCG is a free-to-play deckbuilding card game set on Eryxia, where frail scientist-scavengers, hardened military outposts and the heirs of an ancient race fight over what the planet has left behind.',
      'The beta is open. Round 1 started on 17 December 2026, with builds for desktop and Android and an iOS build on TestFlight. Access is handed out on the Eryx Games Discord. Print and play edition drafts are available to try at the table and to design your own cards. The print and play edition is not finished: it is being developed together with the Eryxian TTRPG, and its final form and rules will follow the final version of Eryxian TCG.',
    ],
    features: [
      { label: 'Factions', title: 'Humans, Eryxians, The Collective', text: 'Each faction has its own base deck. Hero cards have their own section in the Codex.' },
      { label: 'Modes', title: 'Solo, Solo Arena, Adventure', text: 'Solo scenarios for testing different combat situations.' },
      { label: 'Codex', title: 'Browse the cards', text: 'A card browser with design notes and lore for each card.' },
      { label: 'Tabletop', title: 'Print and play drafts', text: 'Free drafts to print and try. The edition is still in development, together with the Eryxian TTRPG.' },
    ],
    image: { src: '/media/posts/2/eryxgame-illustration01.webp', alt: 'Three Eryxian TCG cards showing drones and a war machine' },
    slides: [
      { src: '/media/posts/6/eryxian_game_beta.webp', alt: 'A giant gastropoid behind the Eryxian logo' },
      { src: '/media/posts/1/eryxian-titlepageeryxalpha2b.webp', alt: 'Eryxian TCG title artwork' },
    ],
    // Add beta screenshots and videos here. Examples:
    //   { src: '/media/games/eryxian-tcg/battle.webp', alt: 'A battle in progress with five cards on the board' },
    //   { id: 'YOUTUBE_ID', title: 'Eryxian TCG gameplay', poster: '/media/games/eryxian-tcg/battle.webp' },
    screenshots: [
      { src: '/media/games/eryxian-tcg/eryxian-tcg-battle-exoskeleton.webp', alt: 'A battle in Eryxian TCG: an Exoskeleton card faces Commander Thane and a Soldier on a desert board' },
      { src: '/media/games/eryxian-tcg/eryxian-tcg-select-mission-scout.webp', alt: 'The mission scout selection screen with three scouts to choose from' },
    ],
    videos: [],
    platforms: ['iOS', 'Android', 'Windows', 'Print and play (drafts)'],
    genre: 'Deckbuilding card game',
    links: [
      { label: 'Join the beta', href: '/beta/', primary: true },
      { label: 'itch.io', href: 'https://eryxgames.itch.io/' },
      { label: 'Card Codex app', href: 'https://eryxian.com/Eryxian-TCG-Codex/' },
    ],
    related: [
      { label: 'The reworked game system', href: '/eryxian-tcg-reworked-rules-and-game-system.html', note: 'What changed in the rules since the 2024 alpha' },
      { label: 'Card Codex', href: '/coldex-eryxian-legacy-tcg-showcase-of-selected-cards-design-notes-and-lore.html', note: 'Selected cards by faction, with design notes and lore' },
      { label: 'How to get the builds', href: '/download-the-latest-versions.html', note: 'Beta access for desktop, Android and iOS, and the print and play draft files' },
      { label: 'Design the game world', href: '/eryx-design-the-game-world.html', note: 'Worldbuilding and making your own cards' },
      { label: 'Gameplay and rules (2024)', href: '/gameplay-and-rules.html', note: 'Archived overview of the pre-alpha rules' },
      { label: 'Public beta announcement (2024)', href: '/public-beta-of-eryx-tcg-new-factions-and-strategies.html', note: 'Archived. New factions and strategies' },
      { label: 'Pre-alpha announcement (2024)', href: '/eryx-tcg-alpha.html', note: 'Archived. Where it started' },
      { label: 'Gallery: Eryxian TCG', href: '/gallery/tcg/', note: 'Concept art, blueprints and renders' },
    ],
    universe:
      'The card game is the front line of the Eryxian story: the factions, creatures and artifacts on the cards are the same ones documented in the Xenotikon and the lore wiki.',
  },
  {
    id: 'eryxian-ttrpg',
    name: 'Eryxian TTRPG',
    status: 'dev',
    statusLabel: 'In development',
    tagline: 'A tabletop roleplaying game on the colony world of Eryxia.',
    summary:
      'A tabletop roleplaying game on the colony world of Eryxia, with the Xenotikon creature atlas, an equipment catalog and the Forge character generator.',
    body: [
      'The Eryxian TTRPG is a tabletop roleplaying game set in the Eryxian universe. It is compatible with Eryxian TCG cards and shares its world with every other Eryxian game.',
      'The rules are published as they are written: the universe overview, the Xenotikon lifeform compendium with creature construction rules, and the equipment catalog with crafting rules. Eryxian Forge, a character generator and game management app, is in prototype.',
    ],
    image: { src: '/media/posts/7/worldbuilding-bp-illus05bc.webp', alt: 'Blueprint of an Eryxian cyborg exosuit' },
    platforms: ['Tabletop'],
    genre: 'Tabletop roleplaying game',
    links: [
      { label: 'Read the universe overview', href: '/eryxian-ttrpg-universe-overview.html', primary: true },
      { label: 'GM utilities', href: 'https://eryxian.com/Eryxian/' },
      { label: 'Lore wiki', href: 'https://github.com/eryxgames/Eryxian/wiki' },
    ],
    related: [
      { label: 'Universe overview', href: '/eryxian-ttrpg-universe-overview.html', note: 'Setting, system and who you are' },
      { label: 'Xenoticon: lifeform compendium', href: '/eryxian-xenotikon.html', note: 'Creature design and construction rules' },
      { label: 'Equipment catalog', href: '/equipment-catalog.html', note: 'Weapons, consumables, upgrades, artifacts' },
    ],
    universe:
      'The TTRPG is the widest view of the universe. Its books define the creatures, equipment and places that the card games and text games draw on.',
  },
  {
    id: 'eryxian-civilizations',
    name: 'Eryxian Civilizations',
    status: 'dev',
    statusLabel: 'In development',
    tagline: 'A strategic card game and the second instalment of the Eryxian trilogy.',
    summary:
      'A strategic card game and the second instalment of the Eryxian trilogy. Print and play edition drafts are on itch.io.',
    body: [
      'Eryxian Civilizations is a strategic card game in development as a companion to Eryxian TCG and the second instalment in the Eryxian trilogy.',
      'Print and play edition drafts are available while development continues. The edition is not finished, and its final form and rules will follow the final version of Eryxian TCG.',
    ],
    image: { src: '/media/posts/8/intro-illus03.webp', alt: 'Eryxian Civilizations artwork' },
    platforms: ['Print and play (drafts)'],
    genre: 'Strategic card game',
    links: [
      { label: 'itch.io', href: 'https://eryxgames.itch.io/eryxian-civilizations', primary: true },
      { label: 'GitHub', href: 'https://github.com/eryxgames/Eryxian' },
    ],
    related: [
      { label: 'Gallery: Eryxian Civilizations', href: '/gallery/civilizations/', note: 'Concept art, blueprints and renders' },
    ],
    universe:
      'Civilizations is the second part of the Eryxian trilogy that begins with Eryxian TCG, and shares its factions and world.',
  },
  {
    id: 'cargo',
    name: 'Cargo',
    status: 'playable',
    statusLabel: 'Playable · trilogy in progress',
    tagline: 'A text space trading saga in three parts.',
    summary:
      'A text space trading saga in three parts. Captain a modular cargo hauler between planets, outposts and stations, and carry your captain from one part to the next.',
    body: [
      'Cargo is a text-based space trading and exploration game. You navigate between planets, outposts, bases and stations as the merchant captain of a modular cargo hauler. It runs in a terminal, including on a phone through Termux.',
      'Cargo 2 continues the saga about forty years after the Hauler Hansa was founded and is being rebuilt on the CLIo screen and sound layer. Cargo 3, the last part, is in early development: a captain without a ship, centuries later, works the docks until they are trusted with a bridge again.',
      'A captain’s record carries between the parts of the trilogy, so a captain from one game can start the next with their name, ranks and choices.',
    ],
    ascii: '╔════════ C Δ R G Ω ════════╗\n║     Space Trading Saga    ║\n╚═══════════════════════════╝',
    asciiColor: 'var(--ok)',
    terminal: true,
    platforms: ['Linux', 'macOS', 'Windows', 'Android (Termux)'],
    genre: 'Text strategy RPG',
    links: [
      { label: 'itch.io', href: 'https://eryxgames.itch.io/cargo', primary: true },
      { label: 'Cargo on GitHub', href: 'https://github.com/eryxgames/Cargo' },
      { label: 'Cargo 2', href: 'https://github.com/eryxgames/Cargo-2' },
      { label: 'Cargo 3', href: 'https://github.com/eryxgames/Cargo-3' },
      { label: 'Ship manual', href: 'https://github.com/eryxgames/Cargo/wiki/Cargo-Hauler-Ship-Operation-and-Technical-Manual' },
    ],
    related: [
      { label: 'Gallery: Cargo', href: '/gallery/cargo/', note: 'Concept art, blueprints and renders' },
    ],
    universe:
      'Cargo shows the Eryxian universe from the trade lanes: the Hauler Hansa, its captains and the centuries the trilogy spans.',
  },
  {
    id: 'gordian-moon',
    name: 'Gordian Moon',
    status: 'early',
    statusLabel: 'Early · 0.10',
    tagline: 'A turn-based strategy game on a moon where machines fail.',
    summary:
      'A turn-based strategy game on a moon where machines fail. Speak for a hold, set its households to work, and watch what it draws to itself.',
    body: [
      'You speak for a hold on Gordian Moon. Iron works there; anything cleverer than iron does not, for long. Set the households to their works, build, learn and read the sky, and watch what the hold draws to itself, because the more there is of it, the more notice it gets.',
      'The early version has one hold, Fer of the Fers, in two tellings: The Last Generation, twenty-four seasons before the Nearing, and The Great Year, eighty-eight seasons with three ages of knowing and four ways to meet the end.',
      'Gordian Moon is made with CLIo and plays in a terminal and in a browser.',
    ],
    ascii: '┏━╮┏━┓┏━┓╺┳┓╻┏━┓┏┓╻\n┃╺┓┃ ┃┣┳┛ ┃┃┃┣━┫┃┗┫\n┗━┛┗━┛╹┗╸╺┻┛╹╹ ╹╹ ╹\n       MOON',
    asciiColor: 'var(--warn)',
    terminal: true,
    platforms: ['Terminal', 'Browser'],
    genre: 'Turn-based strategy',
    links: [
      { label: 'Gordian Moon on GitHub', href: 'https://github.com/eryxgames/Gordian', primary: true },
      { label: 'Lore wiki', href: 'https://github.com/eryxgames/Eryxian/wiki' },
    ],
    universe:
      'Gordian Moon is set in the Eryxian universe, on a moon where anything cleverer than iron fails.',
  },
  {
    id: 'clio',
    name: 'CLIo',
    status: 'playable',
    statusLabel: 'Play in your browser',
    tagline: 'Games in your terminal.',
    summary:
      'Games in your terminal. An engine for shooters, dungeon crawlers, strategy and adventures in a text window, with RØØTLESS, IRONLID, The Hollow and Derelict.',
    body: [
      'CLIo began as a text game engine for Termux and now makes RPGs, first-person shooters, real-time strategy and adventures in a terminal, with chiptune music. It runs on Linux, macOS, Windows and Android phones, needs nothing but Python, and also plays in a browser.',
      'A multiplayer update is planned, along with symbolic rewards such as avatars and badges that carry over to other Eryxian games.',
    ],
    features: [
      { label: 'Shooter', title: 'RØØTLESS', text: 'A first-person shooter drawn in the terminal, a beat at a time: you step, the monsters step. With a simulatron of training programs, each its own kind of game.' },
      { label: 'Motion demo', title: 'IRONLID', text: 'Bodies moved by CLIo Motion in three first-person levels. Hold a research outpost while squads of androids and a pack of hounds come in.' },
      { label: 'Dungeon crawler', title: 'The Hollow', text: 'Different every time: three classes, tactical fights, loot, shrines. Rogue mode has one life; deck mode makes every fight a card battle.' },
      { label: 'Adventure', title: 'Derelict', text: 'A short sci-fi text adventure aboard an abandoned cargo hauler, with puzzles, conversations and three endings.' },
      { label: 'Terminals demo', title: 'Erebus: Last Watch', text: 'The last watch aboard a cargo hauler, on five consoles: wake the core, scan, open the bay, fly the lander down.' },
    ],
    ascii: '$ python clio.py rootless\n> E1M1  Boot Sector\n> loading ████████░░ 80%',
    asciiColor: 'var(--accent-2)',
    terminal: true,
    platforms: ['Linux', 'macOS', 'Windows', 'Android (Termux)', 'Browser'],
    genre: 'Game engine and terminal games',
    links: [
      { label: 'Play in your browser', href: 'https://eryxian.com/CLIo/', primary: true },
      { label: 'CLIo on GitHub', href: 'https://github.com/eryxgames/CLIo' },
      { label: 'CLIo Motion', href: 'https://eryxian.com/clio-motion/' },
    ],
    universe:
      'CLIo is the workshop of the Eryxian universe. Gordian Moon is built with it, the Cargo sequels use its screen and sound layer, and several of its games are set aboard the cargo haulers of the same universe.',
  },
];

export const getGame = (id: string) => games.find((g) => g.id === id)!;
