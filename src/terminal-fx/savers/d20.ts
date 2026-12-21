// A d20 tumbling in wireframe, then the roll. with: { results: { '20': 'text', '1': 'text', ... } }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const P = (1 + Math.sqrt(5)) / 2;
const V = [[-1, P, 0], [1, P, 0], [-1, -P, 0], [1, -P, 0], [0, -1, P], [0, 1, P], [0, -1, -P], [0, 1, -P], [P, 0, -1], [P, 0, 1], [-P, 0, -1], [-P, 0, 1]];
const E: [number, number][] = [];
for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) {
  const d = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]);
  if (Math.abs(d - 2) < 0.01) E.push([i, j]);
}

const saver: Saver = {
  id: 'd20',
  name: 'Twenty sides',
  about: 'a die that lands, eventually',
  fps: 24,
  create({ g, dots, rand, opts }) {
    const results: Record<string, string> = opts.results ?? { 20: 'Critical. Describe it.', 1: 'The GM smiles.' };
    let rollAt = 0, value = 0, ax = rand() * 6, ay = rand() * 6, spin = 6;
    return (t, dt) => {
      const phase = t - rollAt;
      if (phase > 7) { rollAt = t; spin = 6 + rand() * 4; value = 0; }
      const k = Math.max(0, 1 - phase / 3.2);
      ax += dt * spin * k * k; ay += dt * spin * 0.7 * k * k;
      if (k === 0 && !value) value = 1 + Math.floor(rand() * 20);
      const R = Math.min(dots.w, dots.h) * 0.24;
      const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
      const pr = V.map(([x, y, z]) => {
        const y1 = y * ca - z * sa, z1 = y * sa + z * ca;
        const x2 = x * cb + z1 * sb, z2 = -x * sb + z1 * cb;
        return { x: dots.w / 2 + x2 * R, y: dots.h / 2 - 4 + y1 * R, z: z2 };
      });
      for (const [a, b] of E) {
        const z = (pr[a].z + pr[b].z) / 2;
        dots.line(pr[a].x, pr[a].y, pr[b].x, pr[b].y, z > -0.3 ? mix('#5a4a9a', '#ffd27a', (z + 0.3) / 2) : '#2a2440');
      }
      dots.flush();
      if (value) {
        const s = ` ${value} `;
        g.center(Math.floor(g.rows / 2) - 1, s, value === 20 ? '#0f8' : value === 1 ? '#f66' : '#fff', '#0b0b14');
        g.center(g.rows - 2, results[value] ?? (value >= 15 ? 'Success.' : value >= 8 ? 'Success, at a cost.' : 'Something notices you.'), '#aaa');
      } else g.center(g.rows - 2, 'Rolling...', '#556');
      g.text(1, 0, 'd20', '#556');
    };
  },
};
export default saver;
