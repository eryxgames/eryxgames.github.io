// A shaded torus turning in 3D, drawn with a brightness ramp. with: { colour, caption }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const LUM = '.,-~:;=!*#$@';

const saver: Saver = {
  id: 'torus',
  name: 'Torus',
  about: '3D self-test: one lit ring',
  fps: 20,
  create({ g, opts }) {
    const tint = opts.colour ?? '#7B61FF';
    const zbuf = new Float32Array(g.cols * g.rows);
    const aspect = 0.5; // cells are about twice as tall as wide
    return (t) => {
      zbuf.fill(0);
      const A = t * 0.9, B = t * 0.45;
      const cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);
      const K1 = Math.min(g.cols, g.rows / aspect) * 0.25 * 5;
      for (let th = 0; th < 6.283; th += 0.07) {
        const ct = Math.cos(th), st = Math.sin(th);
        for (let ph = 0; ph < 6.283; ph += 0.025) {
          const cp = Math.cos(ph), sp = Math.sin(ph);
          const cx = 2 + ct, cy = st;
          const x = cx * (cB * cp + sA * sB * sp) - cy * cA * sB;
          const y = cx * (sB * cp - sA * cB * sp) + cy * cA * cB;
          const z = 5 + cA * cx * sp + cy * sA;
          const ooz = 1 / z;
          const xp = Math.floor(g.cols / 2 + K1 * ooz * x * 0.5);
          const yp = Math.floor(g.rows / 2 + 1 - K1 * ooz * y * 0.5 * aspect);
          if (!g.inside(xp, yp)) continue;
          const L = cp * ct * sB - cA * ct * sp - sA * st + cB * (cA * st - ct * sA * sp);
          const i = yp * g.cols + xp;
          if (ooz > zbuf[i]) {
            zbuf[i] = ooz;
            const l = Math.max(0, L) / 1.42;
            g.set(xp, yp, LUM[Math.min(LUM.length - 1, Math.floor(l * LUM.length))], mix('#1b1530', tint, 0.25 + l * 0.9 > 1 ? 1 : 0.25 + l * 0.9));
          }
        }
      }
      if (opts.caption) g.center(g.rows - 1, opts.caption, '#556');
    };
  },
};
export default saver;
