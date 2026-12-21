// Shapes shared by the screensaver and glitch modules. How to add one: README.md in this folder.
import type { Screen } from './screen';
import type { Grid, Dots as GridDots, Pixels } from './grid';

export interface AdCopy {
  company: string; // shown small in the corner
  logo?: string; // big letters; the company name when left out
  slogans: string[]; // typed out one after another
  fine: string; // the small print that scrolls along the bottom
  color?: string; // main colour
  backdrop?: 'stars' | 'rain' | 'pulse'; // only for the plain `billboard` saver
}

// A company of the second advert set (`sponsors` in the data file): gradient logo, a scene behind.
export interface Sponsor {
  logo: string; // drawn in big letters: A-Z, 0-9, / & - . ! ' and Ø; keep it short (about 6 letters)
  name: string; // the full name, under the logo
  colours: [string, string]; // the logo fades from the first colour to the second
  slogans: string[];
  fine: string;
  scene: string; // a screensaver that plays behind: one of the files in savers/ with a create()
  with?: Record<string, unknown>; // options for the scene
}

export interface PoolEntry {
  saver: string;
  ad?: string; // for `billboard`: a key of `ads`
  sponsor?: string; // for `sponsored`: a key of `sponsors`
  with?: Record<string, unknown>; // options, for screensavers that take them
  title?: string; // the title bar text, when not the screensaver's own name
  weight?: number;
}

export interface FxConfig {
  game: string;
  idle: [number, number]; // seconds without input before a screensaver starts (a random time in this range)
  rotate: number; // seconds before the next screensaver takes over
  lead?: string; // shown first
  pool: PoolEntry[];
  ads: Record<string, AdCopy>;
  sponsors: Record<string, Sponsor>;
  links: Record<string, { label: string; href: string }>; // printed in the terminal after waking
  glitch: { level: number; every: [number, number] }; // 0 = never, 3 = Gordian Moon
  whispers: string[];
  titles: string[];
  crash: string[];
}

export interface Env { ad?: AdCopy; game: string; rnd: () => number }

export interface Saver {
  name: string; // shown in the title bar
  kind: 'ad' | 'game' | 'science';
  fps?: number; // 15 when left out
  // Called once; returns the function that draws one frame. t and dt are in seconds.
  start(s: Screen, env: Env): (t: number, dt: number) => void;
}

// The other way to write a screensaver: it gets a grid, a braille layer and a half-block pixel
// layer (grid.ts), and options from the data file. Both kinds live side by side in savers/.
export interface Scene {
  g: Grid;
  dots: GridDots; // braille layer: call dots.flush() when done plotting
  pix: Pixels; // half-block layer: call pix.flush() when done
  rand: () => number;
  opts: Record<string, any>; // the `with` options from the data file
}
export interface SceneSaver {
  id?: string;
  name: string;
  about?: string; // one line for `screensaver list`
  fps?: number; // 20 when left out
  create(s: Scene): (t: number, dt: number) => void;
}
export type AnySaver = Saver | SceneSaver;

export interface Ghost { el: HTMLElement; lines: HTMLElement[]; release(): void }

export interface GlitchCtx {
  level: number; // 1 mild, 2 rough, 3 failing
  mount: HTMLElement;
  output: HTMLElement;
  titleEl: HTMLElement;
  baseTitle: string;
  whispers: string[];
  titles: string[];
  crash: string[];
  sleep(ms: number): Promise<void>;
  ghost(): Ghost; // a copy of what is on screen, to distort; the real lines are never touched
  layer(over: 'output' | 'body'): HTMLDivElement; // an empty layer over the terminal
  screen(layer: HTMLElement): Screen; // a character grid on a layer
}

// What a glitch written with dom() can reach. `output` is a copy of the lines on screen.
export interface Live {
  mount: HTMLElement;
  output: HTMLElement;
  rand: () => number;
  lines: string[]; // the game's whispers
}

// A glitch has run(c) or dom(live), whichever is handier to write, and may have screen(),
// which disturbs a running screensaver instead (k runs from 0 to 1 over the glitch).
export interface Glitch {
  min: number; // lowest level at which it happens by itself
  weight?: number;
  run?(c: GlitchCtx): Promise<void>;
  dom?(live: Live): Promise<void>;
  screen?(g: Screen | Grid, rand: () => number, k: number): void;
}

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export interface TerminalApi {
  mount: HTMLElement; titleBar: HTMLElement; output: HTMLElement; inputRow: HTMLElement; inputField: HTMLInputElement;
  cfg: { game?: string; prompt: string }; booted: boolean;
  handlers: Array<(cmd: string, raw: string) => boolean>;
  addLine(l: string | [string, string] | [string, string, string]): void;
}

export interface Loaders {
  savers: Record<string, () => Promise<AnySaver>>;
  glitches: Record<string, Glitch>;
}
