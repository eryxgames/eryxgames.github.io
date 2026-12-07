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
      { name: 'Concept', status: 'done' }, { name: 'Alpha', status: 'done' }, { name: 'Legacy', status: 'active' }, { name: 'Civilizations', status: 'active' },
      { name: 'Cargo', status: 'next' }, { name: 'Ancients', status: 'planned' }, { name: 'Print & Play', status: 'planned' }, { name: 'Printing runs', status: 'planned' },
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
  { date: '2026-12-12', project: 'tcg', title: 'Eryxian TCG beta', text: 'Beta on TestFlight and itch.io, planned for 12 to 17 December.', href: '/beta/', planned: true },
  { date: '2026-12-07', project: 'site', title: 'New eryxian.com', text: 'Rebuilt site with game pages, a tools section, a gallery with topics, and search.', href: '/tools/' },
  { date: '2026-12-06', project: 'tools', title: 'Quadwork 0.6.1', text: 'Quad-clean primitives and quad-preserving mesh operators for Blender.', href: '/tools/quadwork/' },
  { date: '2026-12-01', project: 'tools', title: 'Kurator 0.21', text: 'Local asset manager for artists and game developers.', href: '/tools/kurator/' },
  { date: '2026-11-28', project: 'tools', title: 'RQMesh for Blender 0.2.0', text: 'Structure-aware quad simplification, pole fixing and retopology.', href: '/tools/rqmesh/' },
  { date: '2026-11-13', project: 'tools', title: 'eigenchip 0.11.0', text: 'Reducing music to a few chip voices, with songs for the CLIo engine.', href: '/tools/eigenchip/' },
  { date: '2026-11-05', project: 'tools', title: 'SFX Workbench 0.9.0', text: 'Browser workbench for game sound effects.', href: '/tools/sfx-workbench/' },
  { date: '2026-10-31', project: 'tools', title: 'Project Navigator 0.5.2', text: 'Fast movement through a Unity project.', href: '/tools/project-navigator/' },
  { date: '2026-03-19', project: 'ttrpg', title: 'Eryxian Forge prototype', text: 'Framework for a character generator app for the Eryxian TTRPG, with game management tasks for GMs and players.', href: '/news.html' },
  { date: '2026-02-26', project: 'universe', title: 'Eryxian Library', text: 'Framework for stories, books and audiobooks, connected to the Eryxian wiki.', href: '/news.html' },
  { date: '2025-08-05', project: 'universe', title: 'Ionthara storyline', text: 'The lore expands to other planets.', href: '/news.html' },
  { date: '2025-02-26', project: 'universe', title: 'Lore wiki in alpha', text: 'Species backgrounds, technosorcery and its branches, and an outline of Eryxian science and technology.', href: 'https://github.com/eryxgames/Eryxian/wiki' },
];
