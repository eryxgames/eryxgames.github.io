// A harmonograph: two damped pendulums draw a curve that slowly winds in. A new one every 14 seconds.
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'harmonograph',
  name: 'Harmonograph',
  about: 'two pendulums and a pen',
  fps: 24,
  create({ g, dots, rand, opts }) {
    const from = opts.from ?? '#ffd27a', to = opts.to ?? '#7B61FF';
    let p: number[] = [], born = -99;
    const fresh = (t: number) => {
      const f = [2, 3, 3, 4, 5][Math.floor(rand() * 5)];
      p = [f + (rand() - 0.5) * 0.04, rand() * 6, f - 1 + (rand() - 0.5) * 0.04, rand() * 6, 0.004 + rand() * 0.008, f + 1 + (rand() - 0.5) * 0.03, rand() * 6];
      born = t;
    };
    return (t) => {
      if (t - born > 14) fresh(t);
      const age = t - born;
      const steps = Math.min(4000, Math.floor(age * 420));
      const R = Math.min(dots.w, dots.h) * 0.46;
      for (let i = 0; i < steps; i++) {
        const s = i * 0.03;
        const d = Math.exp(-p[4] * s);
        const x = (Math.sin(p[0] * s + p[1]) * 0.6 + Math.sin(p[5] * s + p[6]) * 0.4) * d;
        const y = (Math.sin(p[2] * s + p[3]) * 0.6 + Math.sin(p[0] * s) * 0.4) * d;
        dots.plot(dots.w / 2 + x * R * 1.2, dots.h / 2 + y * R, mix(from, to, i / 4000));
      }
      dots.flush();
      g.text(1, g.rows - 1, `f ${p[0].toFixed(3)} : ${p[2].toFixed(3)}`, '#445');
    };
  },
};
export default saver;
