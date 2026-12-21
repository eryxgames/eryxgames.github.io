// A grid of characters drawn on a canvas. Every screensaver draws on one of these.
// Drawing each character in its own cell keeps the picture aligned whatever font the visitor has;
// block and braille characters are painted as rectangles so they always join up.
export const TONE = {
  text: '#aaa', accent: '#7B61FF', info: '#4af', ok: '#0f8', warn: '#f90',
  err: '#f66', dim: '#555', rule: '#333', bright: '#fff', bg: '#04060e',
};

export class Screen {
  cols = 0; rows = 0;
  ch: string[] = []; fg: string[] = [];
  bg: (string | null)[] = []; // a background per cell, used by the grid.ts kind of screensaver
  flat = false; // draw ░▒▓ as even tints (grid.ts screensavers) instead of the font's dither
  readonly canvas = document.createElement('canvas');
  private ctx = this.canvas.getContext('2d')!;
  private cw = 7; private lh = 14; private ox = 0; private oy = 0; private dpr = 1; private w = 0; private h = 0;

  constructor(public host: HTMLElement, private fontPx: number, private family: string, public back: string | null = TONE.bg) {
    this.canvas.style.display = 'block';
    host.appendChild(this.canvas);
    this.resize();
  }

  resize() {
    const w = (this.w = this.host.clientWidth), h = (this.h = this.host.clientHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * this.dpr); this.canvas.height = Math.round(h * this.dpr);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    this.ctx.font = `${this.fontPx}px ${this.family}`;
    this.cw = this.ctx.measureText('M').width || this.fontPx * 0.6;
    this.lh = Math.round(this.fontPx * 1.22);
    this.cols = Math.max(8, Math.floor((w - 10) / this.cw));
    this.rows = Math.max(4, Math.floor((h - 6) / this.lh));
    this.ox = (w - this.cols * this.cw) / 2; this.oy = (h - this.rows * this.lh) / 2;
    this.ch = new Array(this.cols * this.rows).fill(' ');
    this.fg = new Array(this.cols * this.rows).fill(TONE.text);
    this.bg = new Array(this.cols * this.rows).fill(null);
  }

  clear() { this.ch.fill(' '); this.bg.fill(null); }

  put(x: number, y: number, c: string, color: string = TONE.text) {
    x = Math.floor(x); y = Math.floor(y);
    if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return;
    const i = y * this.cols + x;
    this.ch[i] = c; this.fg[i] = color;
  }
  get(x: number, y: number) { return x < 0 || y < 0 || x >= this.cols || y >= this.rows ? ' ' : this.ch[y * this.cols + x]; }

  // Writes text; returns the column after it.
  text(x: number, y: number, str: string, color: string = TONE.text) {
    x = Math.floor(x);
    for (const c of str) this.put(x++, y, c, color);
    return x;
  }
  center(y: number, str: string, color: string = TONE.text) { return this.text((this.cols - [...str].length) / 2, y, str, color); }
  right(y: number, str: string, color: string = TONE.text) { return this.text(this.cols - [...str].length - 1, y, str, color); }
  fill(x: number, y: number, w: number, h: number, c: string, color: string = TONE.text) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(x + i, y + j, c, color);
  }
  box(x: number, y: number, w: number, h: number, color: string = TONE.text, round = true) {
    const [tl, tr, bl, br] = round ? '╭╮╰╯' : '┌┐└┘';
    for (let i = 1; i < w - 1; i++) { this.put(x + i, y, '─', color); this.put(x + i, y + h - 1, '─', color); }
    for (let j = 1; j < h - 1; j++) { this.put(x, y + j, '│', color); this.put(x + w - 1, y + j, '│', color); }
    this.put(x, y, tl, color); this.put(x + w - 1, y, tr, color); this.put(x, y + h - 1, bl, color); this.put(x + w - 1, y + h - 1, br, color);
  }
  // Draws lines of text as a picture. Spaces are see-through unless solid is set.
  sprite(x: number, y: number, lines: string[], color: string = TONE.text, solid = false) {
    lines.forEach((line, j) => { let i = 0; for (const c of line) { if (solid || c !== ' ') this.put(x + i, y + j, c, color); i++; } });
  }

  render() {
    const { ctx, cw, lh, ox, oy, cols, rows } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    if (this.back) { ctx.clearRect(0, 0, this.w, this.h); ctx.fillStyle = this.back; ctx.fillRect(0, 0, this.w, this.h); }
    else ctx.clearRect(0, 0, this.w, this.h);
    ctx.font = `${this.fontPx}px ${this.family}`;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    for (let i = 0; i < this.bg.length; i++) {
      if (!this.bg[i]) continue;
      ctx.fillStyle = this.bg[i]!;
      ctx.fillRect(ox + (i % cols) * cw, oy + Math.floor(i / cols) * lh, cw + 0.4, lh + 0.4);
    }
    let last = '';
    const dot = Math.max(1.2, cw * 0.3);
    for (let y = 0, i = 0; y < rows; y++) {
      const py = oy + y * lh;
      for (let x = 0; x < cols; x++, i++) {
        const c = this.ch[i];
        if (c === ' ') continue;
        if (this.fg[i] !== last) ctx.fillStyle = last = this.fg[i];
        const px = ox + x * cw;
        const code = c.charCodeAt(0);
        if (code >= 0x2800 && code <= 0x28ff) {
          const b = code - 0x2800;
          for (let k = 0; k < 8; k++) {
            if (!(b & (1 << k))) continue;
            const dx = k === 3 || k === 4 || k === 5 || k === 7 ? 1 : 0;
            const dy = k === 6 || k === 7 ? 3 : k % 3;
            ctx.fillRect(px + cw * (0.25 + dx * 0.5) - dot / 2, py + lh * (0.125 + dy * 0.25) - dot / 2, dot, dot);
          }
        }
        else if (code >= 0x2580 && code <= 0x259f && (this.flat || code < 0x2591 || code > 0x2593) && block(ctx, code, px, py, cw, lh)) continue;
        else ctx.fillText(c, px + cw / 2, py + lh / 2 + 0.5);
      }
    }
  }
}

// Block elements U+2580 to U+259F painted as shapes: halves, eighths, quadrants; shades as tints.
function block(ctx: CanvasRenderingContext2D, code: number, x: number, y: number, w: number, h: number) {
  const r = (rx: number, ry: number, rw: number, rh: number) => ctx.fillRect(x + rx * w, y + ry * h, rw * w + 0.4, rh * h + 0.4);
  if (code === 0x2580) return r(0, 0, 1, 0.5), true;
  if (code >= 0x2581 && code <= 0x2588) { const f = (code - 0x2580) / 8; return r(0, 1 - f, 1, f), true; }
  if (code >= 0x2589 && code <= 0x258f) { const f = (0x2590 - code) / 8; return r(0, 0, f, 1), true; }
  if (code === 0x2590) return r(0.5, 0, 0.5, 1), true;
  if (code === 0x2594) return r(0, 0, 1, 1 / 8), true;
  if (code === 0x2595) return r(7 / 8, 0, 1 / 8, 1), true;
  if (code >= 0x2591 && code <= 0x2593) {
    const a = ctx.globalAlpha;
    ctx.globalAlpha = a * [0.25, 0.5, 0.75][code - 0x2591];
    r(0, 0, 1, 1);
    ctx.globalAlpha = a;
    return true;
  }
  const q = ({ 0x2596: 4, 0x2597: 8, 0x2598: 1, 0x2599: 13, 0x259a: 9, 0x259b: 7, 0x259c: 11, 0x259d: 2, 0x259e: 6, 0x259f: 14 } as Record<number, number>)[code];
  if (!q) return false;
  if (q & 1) r(0, 0, 0.5, 0.5);
  if (q & 2) r(0.5, 0, 0.5, 0.5);
  if (q & 4) r(0, 0.5, 0.5, 0.5);
  if (q & 8) r(0.5, 0.5, 0.5, 0.5);
  return true;
}

// A finer drawing surface on top of a Screen: braille dots, 2 across and 4 down in each character.
const BIT = [[0x1, 0x8], [0x2, 0x10], [0x4, 0x20], [0x40, 0x80]];
export class Dots {
  w: number; h: number;
  private bits: Uint8Array; private col: string[];
  constructor(private s: Screen) {
    this.w = s.cols * 2; this.h = s.rows * 4;
    this.bits = new Uint8Array(s.cols * s.rows); this.col = new Array(s.cols * s.rows).fill(TONE.text);
  }
  clear() { this.bits.fill(0); }
  set(x: number, y: number, color?: string) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y >> 2) * this.s.cols + (x >> 1);
    this.bits[i] |= BIT[y & 3][x & 1];
    if (color) this.col[i] = color;
  }
  unset(x: number, y: number) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.bits[(y >> 2) * this.s.cols + (x >> 1)] &= ~BIT[y & 3][x & 1];
  }
  line(x0: number, y0: number, x1: number, y1: number, color?: string) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) this.set(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, color);
  }
  // Copies the dots onto the screen. Cells that already hold text are kept unless over is set.
  blit(color?: string, over = false) {
    const { cols } = this.s;
    for (let i = 0; i < this.bits.length; i++) {
      if (!this.bits[i]) continue;
      const x = i % cols, y = (i / cols) | 0;
      if (!over && this.s.get(x, y) !== ' ') continue;
      this.s.put(x, y, String.fromCharCode(0x2800 + this.bits[i]), color ?? this.col[i]);
    }
  }
}
