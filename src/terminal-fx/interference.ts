// Interference on a running screensaver: rows slip sideways, characters turn to garbage,
// a band drops out. The level comes from the game (Gordian Moon is 3).
import type { Screen } from './screen';

const JUNK = '▓▒░#%&@$?/\\|<>=+*¤§';
const CHANCE = [0, 0.0015, 0.012, 0.035];

export function makeInterference(level: number) {
  let until = 0, kind = 0, seed = 0;
  return (s: Screen, now: number) => {
    if (level <= 0) return;
    if (now > until) {
      if (Math.random() > CHANCE[Math.min(level, 3)]) return;
      until = now + 90 + Math.random() * (120 + level * 110);
      kind = Math.floor(Math.random() * (level >= 3 ? 4 : 3));
      seed = Math.floor(Math.random() * 1e6);
    }
    const { cols, rows } = s;
    const r = (n: number) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
    if (kind === 0) {
      // rows slip sideways
      for (let k = 0; k < 1 + level; k++) {
        const y = r(rows), d = r(4 + level * 3) - 2 - level, a = y * cols;
        const ch = s.ch.slice(a, a + cols), fg = s.fg.slice(a, a + cols);
        for (let x = 0; x < cols; x++) { const from = (((x - d) % cols) + cols) % cols; s.ch[a + x] = ch[from]; s.fg[a + x] = fg[from]; }
      }
    } else if (kind === 1) {
      for (let k = 0; k < cols * rows * 0.012 * level; k++) { const i = r(cols * rows); s.ch[i] = JUNK[r(JUNK.length)]; }
    } else if (kind === 2) {
      const y = r(rows), h = 1 + r(2 + level);
      for (let j = y; j < Math.min(rows, y + h); j++) for (let x = 0; x < cols; x++) s.ch[j * cols + x] = r(5) ? ' ' : '░';
    } else {
      // the whole picture loses its vertical hold
      const d = 1 + r(rows - 1);
      const ch = s.ch.slice(), fg = s.fg.slice();
      for (let i = 0; i < ch.length; i++) { const from = (i + d * cols) % ch.length; s.ch[i] = ch[from]; s.fg[i] = fg[from]; }
    }
  };
}
