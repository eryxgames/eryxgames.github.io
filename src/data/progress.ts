// Devlog data: the roadmap (where each project stands) and the progress timeline (what happened when).
// How to change them: docs/EDITING.md ("Devlog").

export type PhaseStatus = 'done' | 'active' | 'next' | 'planned';

export interface RoadmapTrack {
  id: string;
  label: string;
  href?: string; // page of the project
  milestone?: string; // the next big version
  phases: { name: string; status: PhaseStatus }[];
}

// One row per project. Move a phase forward by changing its status word.
export const roadmap: RoadmapTrack[] = [
  {
    id: 'tcg', label: 'Eryxian TCG', href: '/games/eryxian-tcg/', milestone: 'v1.0',
    phases: [
      { name: 'Concept', status: 'done' }, { name: 'Alpha', status: 'done' }, { name: 'Legacy', status: 'active' }, { name: 'Civilizations', status: 'active' }, { name: 'Print & Play drafts', status: 'active' },
      { name: 'Cargo', status: 'next' }, { name: 'Ancients', status: 'planned' }, { name: 'Print & Play edition', status: 'planned' }, { name: 'Printing runs', status: 'planned' },
    ],
  },
  {
    id: 'ttrpg', label: 'Eryxian TTRPG', href: '/games/eryxian-ttrpg/', milestone: 'v1.0',
    phases: [
      { name: 'Design', status: 'done' }, { name: 'Core rules', status: 'active' }, { name: 'Xenotikon', status: 'active' },
      { name: 'Crafting', status: 'next' }, { name: 'Sourcebook', status: 'planned' }, { name: 'Compendium', status: 'planned' },
    ],
  },
  {
    id: 'universe', label: 'Eryxian universe', href: '/universe/', milestone: 'v1.0',
    phases: [
      { name: 'Lore', status: 'done' }, { name: 'Development', status: 'active' }, { name: 'Wiki', status: 'active' }, { name: 'Stories', status: 'active' },
      { name: 'Scenarios', status: 'next' }, { name: 'Campaigns', status: 'planned' }, { name: 'Publishing', status: 'planned' },
    ],
  },
];

export const statusLabel: Record<PhaseStatus, string> = { done: 'Completed', active: 'Active', next: 'Next', planned: 'Planned' };

// Projects an entry of the timeline can belong to.
export const projects: Record<string, { label: string; color: string }> = {
  tcg: { label: 'Eryxian TCG', color: 'var(--accent-2)' },
  ttrpg: { label: 'Eryxian TTRPG', color: 'var(--warn)' },
  universe: { label: 'Universe', color: 'var(--ok)' },
  games: { label: 'Games', color: 'var(--ok)' },
  tools: { label: 'Tools', color: '#8fb4ff' },
  site: { label: 'Website', color: 'var(--muted)' },
};

// Filter chips above the timeline. Each chip shows the entries of the listed projects.
export const progressFilters: { id: string; label: string; projects?: string[] }[] = [
  { id: 'tcg', label: 'Eryxian TCG', projects: ['tcg'] },
  { id: 'universe', label: 'Eryxian Universe', projects: ['universe', 'ttrpg', 'games'] },
  { id: 'tools', label: 'Tools', projects: ['tools'] },
  { id: 'all', label: 'All' },
];
// The chip that is selected when the page opens. After the "until" day it goes back to All by itself.
export const progressDefault = { filter: 'tcg', until: '2026-12-31' };

export interface ProgressEntry {
  date: string; // YYYY-MM-DD
  project: keyof typeof projects;
  title: string;
  text?: string;
  href?: string;
  planned?: boolean; // a date that is announced but has not happened yet
}

// Newest first is not required; the page sorts by date. Dated articles are added automatically.
export const progress: ProgressEntry[] = [
  { date: '2026-12-12', project: 'tcg', title: 'Eryxian TCG beta', text: 'Beta on TestFlight and itch.io. It opens between 12 and 17 December and continues after that.', href: '/beta/', planned: true },
  { date: '2026-12-07', project: 'site', title: 'New eryxian.com', text: 'Rebuilt site with game pages, a tools section, a gallery with topics, and search.', href: '/tools/' },
  { date: '2026-12-06', project: 'tools', title: 'Quadwork 0.6.1', text: 'Quad-clean primitives and quad-preserving mesh operators for Blender.', href: '/tools/quadwork/' },
  { date: '2026-12-01', project: 'tools', title: 'Kurator 0.21', text: 'Local asset manager for artists and game developers.', href: '/tools/kurator/' },
  { date: '2026-11-29', project: 'tcg', title: 'Version 0.2.3', text: 'Build 14, with a trained model for generating material maps from card art.', href: '/tools/pbr-experiments/' },
  { date: '2026-11-28', project: 'tools', title: 'RQMesh for Blender 0.2.0', text: 'Structure-aware quad simplification, pole fixing and retopology.', href: '/tools/rqmesh/' },
  { date: '2026-11-25', project: 'games', title: 'CLIo Motion and CLIo Picture', text: 'Rule-based character movement and fast drawing for the CLIo engine.', href: '/tools/clio-motion/' },
  { date: '2026-11-21', project: 'tcg', title: 'Crafting', text: 'Recipes, a craft book and a workshop for items.' },
  { date: '2026-11-13', project: 'tools', title: 'eigenchip 0.11.0', text: 'Reducing music to a few chip voices, with songs for the CLIo engine.', href: '/tools/eigenchip/' },
  { date: '2026-11-05', project: 'tools', title: 'SFX Workbench 0.9.0', text: 'Browser workbench for game sound effects.', href: '/tools/sfx-workbench/' },
  { date: '2026-11-01', project: 'tcg', title: 'Items, perks and the perk tree', text: 'An item belt and loadout for battles, and perks to unlock. Version 0.2.2.' },
  { date: '2026-10-31', project: 'tools', title: 'Project Navigator 0.5.2', text: 'Fast movement through a Unity project, made while building the game.', href: '/tools/project-navigator/' },
  { date: '2026-10-26', project: 'tcg', title: 'First sounds from SFX Workbench', text: 'New effects made with our own sound tool go into the game.', href: '/tools/sfx-workbench/' },
  { date: '2026-10-20', project: 'tcg', title: 'Localisation and depth cards', text: 'The interface and cards in the core languages, and card art with depth. Version 0.2.0.' },
  { date: '2026-10-14', project: 'tcg', title: 'Reactive battle backgrounds', text: 'Backgrounds that respond to the fight, with weapon effects from lasers to flamethrowers. Version 0.1.9.' },
  { date: '2026-10-06', project: 'tcg', title: 'All campaigns playable in alpha', text: 'Every existing campaign runs from start to end.' },
  { date: '2026-09-29', project: 'tcg', title: 'Garrisons, vehicles and bosses', text: 'Units that load and unload, boss encounters and interactive tiles.' },
  { date: '2026-09-26', project: 'tcg', title: 'Battle lab', text: 'Automated battles for balance testing across levels and difficulty tiers.' },
  { date: '2026-09-12', project: 'tcg', title: 'Difficulty tiers and battle log', text: 'Levels in several difficulties, a challenge tracker and a log of every battle. Version 0.1.6.' },
  { date: '2026-08-31', project: 'universe', title: 'Campaigns and the TCG world', text: 'Wiki pages for the campaigns, the TCG world overview, Cairo and The Ballast.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2026-08-30', project: 'tcg', title: 'Stronger AI', text: 'Twelve AI levels, with new spells, statuses and effects.' },
  { date: '2026-08-10', project: 'tcg', title: '3D board, gauntlets and training', text: 'A switch between 2D and 3D boards, gauntlet runs and training opponents.' },
  { date: '2026-08-09', project: 'tcg', title: 'First iOS build', text: 'Version 0.1.0 runs on iPhone and iPad.' },
  { date: '2026-08-06', project: 'tcg', title: 'Events, tournaments and sieges', text: 'Timed events with standings, and card trading between players.' },
  { date: '2026-08-01', project: 'tcg', title: 'Unbound faction', text: 'A new faction, with Windows and Mac clients.' },
  { date: '2026-07-28', project: 'tcg', title: 'Lobby and tutorial', text: 'A quick lobby with live and recent games, battle commentary and a tutorial.' },
  { date: '2026-06-30', project: 'tcg', title: 'Multiplayer duels', text: 'Online accounts and duels between players.' },
  { date: '2026-06-04', project: 'tcg', title: 'Music system', text: 'Soundtracks built from stems with an effects mixer.' },
  { date: '2026-06-01', project: 'tcg', title: 'AI temperaments', text: 'Opponents with different temperaments, and conditional critical effects.' },
  { date: '2026-05-28', project: 'tcg', title: 'Environments and terrain', text: 'Battlefields with terrain, movement costs and bonuses.' },
  { date: '2026-05-16', project: 'tcg', title: 'Narrative editor', text: 'Scripted scenarios with characters and dialogue.' },
  { date: '2026-05-05', project: 'universe', title: 'Collective Vectorspace and currency', text: 'New wiki pages on the Collective and on money in the Eryxian universe.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2026-04-30', project: 'universe', title: 'Sciences, tribes and locations', text: 'Wiki pages on the Solarians, computer factions, propulsion, planetary navigation, sciences, tribes and locations.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2026-04-23', project: 'tools', title: 'Map Location Editor', text: 'Place named points on a map image and export them for a game.', href: '/tools/map-location-editor/' },
  { date: '2026-04-18', project: 'tcg', title: 'Quest system', text: 'Generated quests with their own rewards.' },
  { date: '2026-04-13', project: 'tcg', title: 'Player profile', text: 'Medals, traits and titles.' },
  { date: '2026-04-11', project: 'tcg', title: 'Card upgrades and levels', text: 'Cards can be upgraded, and players and units level up.' },
  { date: '2026-04-08', project: 'tcg', title: 'Campaign mode', text: 'Campaigns on a generated map of nodes, with leaders to choose.' },
  { date: '2026-03-19', project: 'tools', title: 'Card Codex app', text: 'A browser for the cards of Eryxian TCG.', href: '/tools/card-codex/' },
  { date: '2026-03-19', project: 'ttrpg', title: 'Eryxian Forge prototype', text: 'Framework for a character generator app for the Eryxian TTRPG, with game management tasks for GMs and players.', href: '/news.html' },
  { date: '2026-03-06', project: 'tcg', title: 'Development resumes', text: 'New menus, interface and card pack designs.' },
  { date: '2026-02-26', project: 'universe', title: 'Eryxian Library', text: 'Framework for stories, books and audiobooks, connected to the Eryxian wiki.', href: '/news.html' },
  { date: '2025-08-05', project: 'universe', title: 'Human history', text: 'The history of humans in the Eryxian universe joins the wiki.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-06-16', project: 'universe', title: 'Ionthara storyline', text: 'The lore expands to other planets.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-06-03', project: 'universe', title: 'Characters, eras and astronomy', text: 'Wiki pages on characters and heroes, eras and epochs, astronomy and the cargo hauler factions.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-03-08', project: 'universe', title: 'Factions, Labyrinths and the games', text: 'Human and Collective backstories and equipment, the Labyrinths, linguistics, and a wiki page for each game.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-02-26', project: 'universe', title: 'Technology and Star Minds', text: 'Technology, interstellar travel, Star Minds, Gordian Moon, hyperstructures and technosorcery.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-02-20', project: 'universe', title: 'The lore wiki opens', text: 'The world, lore, civilizations and mythos of the Eryxian universe.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
  { date: '2025-02-15', project: 'games', title: 'Cargo 3', href: '/games/cargo/' },
  { date: '2025-01-23', project: 'games', title: 'Cargo 2', href: '/games/cargo/' },
  { date: '2024-12-23', project: 'tools', title: 'Cardmaker', text: 'A card maker for the Eryxian card games.', href: 'https://github.com/eryxgames/cardmaker' },
  { date: '2024-12-06', project: 'games', title: 'CLIo', text: 'The terminal game engine begins.', href: '/games/clio/' },
  { date: '2024-12-05', project: 'games', title: 'Cargo and Gordian Moon', text: 'Two text games begin: a space trading saga and a strategy game.', href: '/games/' },
  { date: '2024-06-28', project: 'tcg', title: 'First sound design pass', text: 'A base of original sound effects.' },
  { date: '2024-06-18', project: 'tcg', title: 'Arena mode', text: 'Arena battles with their own levels.' },
  { date: '2024-06-14', project: 'games', title: 'Eryxian Civilizations print and play drafts', text: 'First drafts of the print and play edition.', href: '/games/eryxian-civilizations/' },
  { date: '2024-06-13', project: 'site', title: 'eryxian.com goes online', text: 'The original site, with the print and play edition drafts of Eryx TCG.' },
  { date: '2024-06-03', project: 'tcg', title: 'Basic card set', text: 'The first full set of cards, the Human campaign to level 20, and the first Android tablet build.' },
  { date: '2024-05-06', project: 'tcg', title: 'Development starts', text: 'The first project in Unity 6.' },
];
