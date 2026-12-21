// The drawing layers of the second kind of screensaver (the ones with create() in savers/):
// a grid of characters, each with a colour and an optional background, and two finer layers
// made of real Unicode cells:
//   Dots  : braille cells, 2 x 4 dots per character (for lines, orbits, attractors)
//   Pixels: half blocks ▀, 1 x 2 coloured pixels per character (for sprites and fills)
// scene.ts copies the grid onto the Screen (screen.ts), which paints it.

export type Colour = string;

export class Grid {
  ch: string[] = [];
  fg: Colour[] = [];
  bg: (Colour | null)[] = [];
  constructor(public cols: number, public rows: number, public base: Colour = '#aaa') {
    this.clear();
  }
  clear() {
    const n = this.cols * this.rows;
    this.ch = new Array(n).fill(' ');
    this.fg = new Array(n).fill(this.base);
    this.bg = new Array(n).fill(null);
  }
  inside(x: number, y: number) {
    return x >= 0 && y >= 0 && x < this.cols && y < this.rows;
  }
  set(x: number, y: number, c: string, col?: Colour, bg?: Colour | null) {
    x = Math.round(x); y = Math.round(y);
    if (!this.inside(x, y)) return;
    const i = y * this.cols + x;
    this.ch[i] = c;
    if (col) this.fg[i] = col;
    if (bg !== undefined) this.bg[i] = bg;
  }
  get(x: number, y: number) {
    return this.inside(x, y) ? this.ch[y * this.cols + x] : ' ';
  }
  text(x: number, y: number, s: string, col?: Colour, bg?: Colour | null) {
    const chars = Array.from(s);
    for (let i = 0; i < chars.length; i++) this.set(x + i, y, chars[i], col, bg);
  }
  /** Text centred on the row. Returns the column it starts at. */
  center(y: number, s: string, col?: Colour, bg?: Colour | null) {
    const x = Math.floor((this.cols - Array.from(s).length) / 2);
    this.text(x, y, s, col, bg);
    return x;
  }
  /** Blank a rectangle, optionally with a background, so text on top of a scene stays readable. */
  blank(x: number, y: number, w: number, h: number, bg: Colour | null = null) {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, ' ', undefined, bg);
  }
  box(x: number, y: number, w: number, h: number, col: Colour, heavy = false) {
    const [tl, tr, bl, br, hz, vt] = heavy ? ['┏', '┓', '┗', '┛', '━', '┃'] : ['┌', '┐', '└', '┘', '─', '│'];
    for (let i = 1; i < w - 1; i++) { this.set(x + i, y, hz, col); this.set(x + i, y + h - 1, hz, col); }
    for (let j = 1; j < h - 1; j++) { this.set(x, y + j, vt, col); this.set(x + w - 1, y + j, vt, col); }
    this.set(x, y, tl, col); this.set(x + w - 1, y, tr, col);
    this.set(x, y + h - 1, bl, col); this.set(x + w - 1, y + h - 1, br, col);
  }
}

// ── Braille dots ────────────────────────────────────────────────────────────
const BRAILLE_BITS = [
  [0x01, 0x08],
  [0x02, 0x10],
  [0x04, 0x20],
  [0x40, 0x80],
];

export class Dots {
  w: number; h: number;
  bits: Uint8Array;
  col: (Colour | null)[];
  constructor(public grid: Grid) {
    this.w = grid.cols * 2;
    this.h = grid.rows * 4;
    this.bits = new Uint8Array(grid.cols * grid.rows);
    this.col = new Array(grid.cols * grid.rows).fill(null);
  }
  clear() { this.bits.fill(0); this.col.fill(null); }
  plot(x: number, y: number, col?: Colour) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y >> 2) * this.grid.cols + (x >> 1);
    this.bits[i] |= BRAILLE_BITS[y & 3][x & 1];
    if (col) this.col[i] = col;
  }
  line(x0: number, y0: number, x1: number, y1: number, col?: Colour) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let k = 0; k <= n; k++) this.plot(x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n, col);
  }
  circle(cx: number, cy: number, r: number, col?: Colour) {
    const n = Math.max(12, Math.ceil(r * 6));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      this.plot(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1, col);
    }
  }
  /** Write the dots into the grid. Cells with no dots are left alone. */
  flush(fallback: Colour = '#aaa') {
    const g = this.grid;
    for (let i = 0; i < this.bits.length; i++) {
      if (!this.bits[i]) continue;
      g.ch[i] = String.fromCharCode(0x2800 + this.bits[i]);
      g.fg[i] = this.col[i] ?? fallback;
    }
  }
}

// ── Half-block pixels ───────────────────────────────────────────────────────
export class Pixels {
  w: number; h: number;
  px: (Colour | null)[];
  constructor(public grid: Grid) {
    this.w = grid.cols;
    this.h = grid.rows * 2;
    this.px = new Array(this.w * this.h).fill(null);
  }
  clear() { this.px.fill(null); }
  set(x: number, y: number, col: Colour | null) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.px[y * this.w + x] = col;
  }
  /** Draw a sprite given as rows of letters, with a palette for the letters ('.' is empty). */
  sprite(x: number, y: number, rows: string[], palette: Record<string, Colour>) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = palette[row[i]];
        if (c) this.set(x + i, y + j, c);
      }
    });
  }
  flush() {
    const g = this.grid;
    for (let y = 0; y < g.rows; y++) {
      for (let x = 0; x < g.cols; x++) {
        const top = this.px[(y * 2) * this.w + x];
        const bot = this.px[(y * 2 + 1) * this.w + x];
        if (!top && !bot) continue;
        const i = y * g.cols + x;
        if (top && bot) {
          if (top === bot) { g.ch[i] = '█'; g.fg[i] = top; }
          else { g.ch[i] = '▀'; g.fg[i] = top; g.bg[i] = bot; }
        } else if (top) { g.ch[i] = '▀'; g.fg[i] = top; }
        else { g.ch[i] = '▄'; g.fg[i] = bot!; }
      }
    }
  }
}

// ── Brightness ramps ────────────────────────────────────────────────────────
export const RAMP = ' .:-=+*#%@';
export const RAMP_LONG = ' .\'`^",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$';
export const SHADE = ' ░▒▓█';
export const ramp = (v: number, chars = RAMP) => chars[Math.max(0, Math.min(chars.length - 1, Math.floor(v * chars.length)))];

// ── Small helpers every saver uses ──────────────────────────────────────────
export function rng(seed = Date.now()) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/** Wrap text to a width, breaking on spaces. */
export function wrap(s: string, width: number) {
  const out: string[] = [];
  let line = '';
  for (const w of s.split(/\s+/)) {
    if (!w) continue;
    if (line && (line + ' ' + w).length > width) { out.push(line); line = w; }
    else line = line ? line + ' ' + w : w;
  }
  if (line) out.push(line);
  return out;
}

/** Mix two colours written #rgb or #rrggbb. */
const hex = (c: string) => parseInt(c.length === 4 ? c[1] + c[1] + c[2] + c[2] + c[3] + c[3] : c.slice(1, 7), 16);
export function mix(a: string, b: string, t: number) {
  t = Math.max(0, Math.min(1, t));
  const pa = hex(a), pb = hex(b);
  const ch = (p: number, s: number) => (p >> s) & 255;
  const m = (s: number) => Math.round(ch(pa, s) + (ch(pb, s) - ch(pa, s)) * t);
  return '#' + ((1 << 24) | (m(16) << 16) | (m(8) << 8) | m(0)).toString(16).slice(1);
}
