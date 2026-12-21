// Bubbles rising through something fizzy. with: { from, to }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'bubbles',
  name: 'Fizz',
  about: 'carbonation, studied closely',
  fps: 24,
  create({ dots, rand, opts }) {
    const from = opts.from ?? '#ff4fa3', to = opts.to ?? '#40e0d0';
    const make = (y?: number) => ({ x: rand() * dots.w, y: y ?? dots.h + rand() * 20, r: 0.6 + rand() * rand() * 7, v: 4 + rand() * 10, ph: rand() * 6 });
    const bubbles = Array.from({ length: Math.round(dots.w * 0.35) }, () => make(rand() * dots.h));
    return (t, dt) => {
      for (const b of bubbles) {
        b.y -= dt * b.v * (1 + 2 / b.r);
        const x = b.x + Math.sin(t * 2 + b.ph) * 1.5;
        if (b.y < -b.r * 2) Object.assign(b, make());
        const c = mix(from, to, Math.max(0, Math.min(1, b.y / dots.h)));
        if (b.r < 1.2) dots.plot(x, b.y, c);
        else dots.circle(x, b.y, b.r, c);
      }
      dots.flush();
    };
  },
};
export default saver;
