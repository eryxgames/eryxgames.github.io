// Gordian Moon: Gord fills the sky over the hold, the two suns dance, the signal fire burns.
// Now and then something answers it.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { hash2, noise2, shade } from '../util';

const saver: Saver = {
  name: 'Gordian Moon', kind: 'game',
  start(s) {
    const R = s.rows * 0.47, cx = s.cols * 0.66, cy = s.rows * 0.4, ground = s.rows - 4;
    const L = [-0.74, 0.22, 0.63];
    const fire = Math.floor(s.cols * 0.2);
    return (t) => {
      for (let y = 1; y < ground; y++) for (let x = 0; x < s.cols; x++) {
        const dx = (x - cx) / (2 * R), dy = (y - cy) / R, r2 = dx * dx + dy * dy;
        if (r2 > 1) { if (hash2(x, y) > 0.97) s.put(x, y, '·', TONE.rule); continue; }
        const dz = Math.sqrt(1 - r2);
        const lum = Math.max(0, dx * L[0] + dy * L[1] + dz * L[2]);
        const band = Math.sin(dy * 11 + 1.8 * noise2(dx * 3 + t * 0.12 * (1 + dy), dy * 5 + 9));
        const v = lum * (0.62 + 0.38 * band);
        if (v > 0.03) s.put(x, y, shade(v * 1.25, '·:░░▒▒▓▓█'), band > 0.2 ? '#d2ae72' : band > -0.4 ? '#a47c50' : '#7a5a3e');
      }
      // the answer, from the dark side
      const k = Math.floor(t / 9), lt = t - k * 9, answered = k > 0 && lt < 1.1;
      if (answered && Math.floor(lt * 7) % 2 === 0) s.put(cx + R * 1.1, cy + R * 0.3, '*', TONE.err);
      // Er Prime and Er Minor, low in the west
      const px = s.cols * 0.1 + Math.cos(t * 0.25) * 2, py = ground - 5 + Math.sin(t * 0.25);
      s.put(px, py, '●', '#ffd98a'); s.put(px + Math.cos(t * 0.9) * 4, py + Math.sin(t * 0.9) * 1.4, '•', '#ff9d6e');
      // the hold
      for (let x = 0; x < s.cols; x++) {
        const hgt = noise2(x * 0.22, 4) > 0.62 ? 2 : noise2(x * 0.22, 4) > 0.45 ? 1 : 0;
        if (hgt === 2) s.put(x, ground - 2, '▄', '#2c2c3a');
        if (hgt >= 1) s.put(x, ground - 1, hgt === 2 ? '█' : '▄', '#2c2c3a');
        s.put(x, ground, '▀', '#2c2c3a');
      }
      s.put(fire, ground - 1, '▲', Math.floor(t * 9) % 3 ? TONE.warn : TONE.err);
      for (let i = 0; i < 4; i++) { const p = (t * 1.3 + i * 0.27) % 1; s.put(fire + Math.sin(i * 2.1 + t) * 1.6 * p, ground - 2 - p * 4, p > 0.6 ? '·' : "'", p > 0.6 ? '#733' : TONE.warn); }
      s.text(1, 0, 'GORDIAN MOON', TONE.accent); s.right(0, 'season 7 of 24', TONE.dim);
      s.center(s.rows - 2, answered ? 'something answered the signal fire' : 'Fer of the Fers  ·  Gord rising', answered ? TONE.err : TONE.text);
      s.center(s.rows - 1, 'iron works here. anything cleverer does not, for long', TONE.dim);
    };
  },
};
export default saver;
