// The Lorenz attractor, turning slowly in 3D. Weather that never repeats.
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'attractor',
  name: 'Strange attractor',
  about: 'Lorenz weather, never repeats',
  fps: 24,
  create({ g, dots, rand, opts }) {
    const sigma = 10, rho = 28, beta = 8 / 3;
    const cold = opts.from ?? '#4af', hot = opts.to ?? '#ff6a5a';
    let p = { x: 0.1 + rand(), y: 0, z: 0 };
    const trail: { x: number; y: number; z: number }[] = [];
    const max = Math.min(2400, dots.w * dots.h * 0.12);
    const step = () => {
      const h = 0.006;
      for (let k = 0; k < 2; k++) {
        const dx = sigma * (p.y - p.x), dy = p.x * (rho - p.z) - p.y, dz = p.x * p.y - beta * p.z;
        p = { x: p.x + dx * h, y: p.y + dy * h, z: p.z + dz * h };
      }
      trail.push(p);
      if (trail.length > max) trail.shift();
    };
    for (let i = 0; i < max * 0.6; i++) step();
    const scale = Math.min(dots.w / 58, dots.h / 52);
    return (t) => {
      for (let i = 0; i < 14; i++) step();
      const a = t * 0.25, ca = Math.cos(a), sa = Math.sin(a);
      for (const q of trail) {
        const x = q.x * ca - q.y * sa;
        const y = q.z - 25;
        dots.plot(dots.w / 2 + x * scale, dots.h / 2 - y * scale, mix(cold, hot, Math.max(0, Math.min(1, q.z / 45))));
      }
      dots.flush();
      g.text(1, 0, 'LORENZ  σ=10  ρ=28  β=8/3', '#556');
      g.text(1, g.rows - 1, `t=${t.toFixed(1).padStart(6)}  x=${p.x.toFixed(2)}`, '#445');
    };
  },
};
export default saver;
