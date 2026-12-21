// Eryxian TTRPG: the twenty-sided die rolls, slows, and the GM comments.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';
import { big, bigWidth } from '../bigfont';

const ROLLS: Array<[number, string]> = [
  [1, 'Critical fail. The GM smiles.'],
  [20, 'Natural 20! It was a check to open a door.'],
  [7, 'Seven. With your modifier: still seven.'],
  [13, 'The GM says "interesting" and writes it down.'],
  [2, 'You notice tracks. They are yours.'],
  [19, 'So close. The GM rolls behind the screen.'],
];
const P = (1 + Math.sqrt(5)) / 2;
const V: number[][] = [];
for (const a of [-1, 1]) for (const b of [-P, P]) V.push([0, a, b], [a, b, 0], [b, 0, a]);
const E: Array<[number, number]> = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.abs(Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]) - 2) < 0.01) E.push([i, j]);

const saver: Saver = {
  name: 'Eryxian TTRPG', kind: 'game', fps: 20,
  start(s) {
    const d = new Dots(s);
    const cx = d.w / 2, cy = d.h / 2 - 2, sc = Math.min(d.h * 0.2, d.w * 0.16);
    return (t) => {
      const n = Math.floor(t / 8.5), lt = t - n * 8.5;
      const u = Math.min(1, lt / 4.6), turn = 15 * (1 - (1 - u) ** 3) + n * 2.1;
      const a = turn, b = turn * 0.63 + 0.4;
      const pts = V.map(([x, y, z]) => {
        const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = z * Math.cos(a) - x * Math.sin(a);
        const y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = z1 * Math.cos(b) + y * Math.sin(b);
        const k = 5 / (5 - z2);
        return [cx + x1 * sc * k, cy + y1 * sc * k, z2];
      });
      d.clear();
      for (const [i, j] of E) if (pts[i][2] + pts[j][2] <= 0) d.line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], '#2c3f4f');
      for (const [i, j] of E) if (pts[i][2] + pts[j][2] > 0) d.line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], u < 1 ? TONE.ok : '#0a7');
      s.text(1, 0, 'ERYXIAN TTRPG', TONE.accent); s.right(0, 'the dice decide', TONE.dim);
      const [value, words] = ROLLS[n % ROLLS.length];
      if (u >= 1) {
        const txt = String(value);
        big(s, txt, s.cols / 2 - bigWidth(txt) / 2, Math.floor(s.rows / 2) - 3, value === 1 ? TONE.err : value === 20 ? TONE.warn : TONE.bright, 'full');
        s.center(s.rows - 2, words, TONE.text);
      } else s.center(s.rows - 2, 'rolling' + '.'.repeat(1 + (Math.floor(t * 3) % 3)), TONE.dim);
      d.blit();
    };
  },
};
export default saver;
