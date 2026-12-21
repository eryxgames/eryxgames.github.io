// The Lorenz attractor, turning slowly. On this sector's instruments it is anomaly Ψ-4.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';
import { hsl } from '../util';

const saver: Saver = {
  name: 'Anomaly Ψ-4', kind: 'science', fps: 20,
  start(s) {
    const d = new Dots(s);
    let x = 0.1, y = 0, z = 0;
    const pts: number[][] = [];
    return (t) => {
      for (let k = 0; k < 14; k++) {
        const h = 0.006, dx = 10 * (y - x), dy = x * (28 - z) - y, dz = x * y - (8 / 3) * z;
        x += dx * h; y += dy * h; z += dz * h;
        pts.push([x, y, z]); if (pts.length > 1500) pts.shift();
      }
      const a = t * 0.3, ca = Math.cos(a), sa = Math.sin(a), sc = Math.min(d.w / 52, d.h / 54);
      d.clear();
      pts.forEach(([px, py, pz], i) => d.set(d.w / 2 + (px * ca - py * sa) * sc, d.h / 2 - (pz - 25) * sc, hsl(250 + (i / pts.length) * 110, 90, 35 + (i / pts.length) * 35)));
      d.blit();
      s.text(1, 0, 'ANOMALY Ψ-4', TONE.accent); s.right(0, '12.4°, 091h', TONE.dim);
      s.text(1, s.rows - 1, `chronon signature 0.${String(7100 + Math.floor(Math.abs(x) * 9)).padStart(4, '0')}`, TONE.warn);
      s.right(s.rows - 1, 'recommend further observation', TONE.dim);
    };
  },
};
export default saver;
