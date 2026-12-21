// Warp through a star field. with: { speed, colour, caption }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'starfield',
  name: 'Star field',
  about: 'cruise speed, stars accounted for',
  fps: 24,
  create({ g, rand, opts }) {
    const n = Math.round(g.cols * g.rows * 0.12);
    const tint = opts.colour ?? '#9fc4ff';
    const stars = Array.from({ length: n }, () => ({ x: rand() * 2 - 1, y: rand() * 2 - 1, z: rand() }));
    const speed = opts.speed ?? 0.25;
    return (t, dt) => {
      const cx = g.cols / 2, cy = g.rows / 2;
      for (const s of stars) {
        s.z -= dt * speed * (1 + 0.5 * Math.sin(t * 0.2));
        if (s.z <= 0.02) { s.x = rand() * 2 - 1; s.y = rand() * 2 - 1; s.z = 1; }
        const px = cx + (s.x / s.z) * cx * 0.6;
        const py = cy + (s.y / s.z) * cy * 0.6;
        const near = 1 - s.z;
        const c = near > 0.85 ? '@' : near > 0.65 ? '*' : near > 0.4 ? '+' : near > 0.2 ? '·' : '.';
        g.set(px, py, c, mix('#334466', tint, Math.min(1, near * 1.3)));
        if (near > 0.7) g.set(px - Math.sign(s.x), py, '-', mix('#223355', tint, near * 0.6));
      }
      if (opts.caption) g.center(g.rows - 1, opts.caption, '#556');
    };
  },
};
export default saver;
