// Events shown on /community/ and /community/events/.
// Add an entry at the top of the list. The pages sort every event into Now, Upcoming or Past
// from its dates, so nothing has to be moved by hand when an event starts or ends.
export type EventType = 'beta' | 'ranked' | 'tournament' | 'siege' | 'boss' | 'competition' | 'other';

export interface GameEvent {
  id: string; // short, lower-case, unique
  title: string;
  type: EventType;
  game?: string; // which game it belongs to, for example "Eryxian TCG"
  start: string; // first day, YYYY-MM-DD
  end?: string; // last day, YYYY-MM-DD. Leave out for an event with no end date yet.
  when?: string; // text shown instead of the dates, for example "Week of 12 December"
  text: string; // one or two sentences
  href?: string; // where the details are: a page on this site or the Discord announcement
  cta?: string; // label of that link. Default: "Details"
}

export const eventTypes: Record<EventType, string> = {
  beta: 'Beta test',
  ranked: 'Ranked duels',
  tournament: 'Tournament',
  siege: 'Siege',
  boss: 'Event boss',
  competition: 'Competition',
  other: 'Event',
};

export const events: GameEvent[] = [
  {
    id: 'tcg-beta-2026-12',
    title: 'Eryxian TCG beta',
    type: 'beta',
    game: 'Eryxian TCG',
    start: '2026-12-12',
    when: 'Opens the week of 12 December 2026',
    text: 'The beta opens between 12 and 17 December on iOS TestFlight and itch.io, and continues after that. Ranked duels are part of the first week.',
    href: '/beta/',
    cta: 'Join the beta',
  },
];

// Design competitions. Nothing is announced yet; the Community page shows these as planned sections.
export const competitions = {
  status: 'To be announced for 2027',
  intro:
    'We are preparing competitions for designs from the Eryxian universe, annual or tied to events. Nothing is scheduled yet. The sections we are thinking about:',
  sections: [
    { title: 'Handcrafted and painted', text: 'Drawings, paintings, miniatures and other work made by hand.' },
    { title: '3D modelled', text: 'Models of ships, vehicles, creatures and places.' },
    { title: 'AI-augmented', text: 'Work made with the help of AI tools, in its own section.' },
    { title: 'Short stories', text: 'Possibly later, in a similar manner.' },
  ],
};

const DAY = 86400000;
export function eventState(e: GameEvent, now = Date.now()): 'now' | 'upcoming' | 'past' {
  if (now < Date.parse(e.start + 'T00:00:00Z')) return 'upcoming';
  if (e.end && now >= Date.parse(e.end + 'T00:00:00Z') + DAY) return 'past';
  return 'now';
}
