// Stacked pulses from a pulsar, the way the first one was famously plotted. The signal is Er Minor's.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';
import { fbm } from '../util';

const saver: Saver = {
  name: 'Signal from Er Minor', kind: 'science',
  start(s) {
    const d = new Dots(s);
    const lines = Math.max(8, Math.floor((s.rows - 4) * 4 / 4.2));
    return (t) => {
      d.clear();
      const top = 14, gap = (d.h - top - 8) / lines, x0 = Math.floor(d.w * 0.12), x1 = Math.floor(d.w * 0.88);
      const horizon = new Float32Array(d.w).fill(d.h);
      for (let i = lines - 1; i >= 0; i--) { // nearest first; a line is hidden where a nearer one is higher
        let prev = -1;
        for (let x = x0; x <= x1; x++) {
          const u = (x - d.w / 2) / (d.w * 0.17);
          const env = Math.exp(-u * u);
          const y = top + i * gap - env * (fbm(x * 0.11, i * 3.7 + t * 0.55, 3) ** 2) * 34 - fbm(x * 0.4, i * 9 + t, 1) * 1.5;
          if (y < horizon[x]) {
            const from = prev < 0 || prev >= horizon[x] ? y : prev;
            for (let yy = Math.min(from, y); yy <= Math.max(from, y); yy++) if (yy < horizon[x]) d.set(x, yy);
            horizon[x] = y; prev = y;
          } else prev = -1;
        }
      }
      d.blit('#d6d6e0');
      s.text(1, 0, 'SIGNAL', TONE.accent); s.text(8, 0, 'ER MINOR', TONE.text); s.right(0, 'period 1.337 s', TONE.dim);
      s.center(s.rows - 1, Math.floor(t / 5) % 2 ? 'origin: not Er Minor. below.' : 'origin: Er Minor', Math.floor(t / 5) % 2 ? TONE.err : TONE.dim);
    };
  },
};
export default saver;
