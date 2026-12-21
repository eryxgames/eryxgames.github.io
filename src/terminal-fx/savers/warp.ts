// Stars rushing past. The oldest screensaver in any universe.
import { TONE } from '../screen';
import type { Saver } from '../types';

const saver: Saver = {
  name: 'In transit', kind: 'science', fps: 20,
  start(s, env) {
    const stars = Array.from({ length: 220 }, () => ({ x: env.rnd() * 2 - 1, y: env.rnd() * 2 - 1, z: env.rnd() }));
    return (t, dt) => {
      const speed = 0.35 + 0.3 * Math.sin(t * 0.35);
      for (const st of stars) {
        st.z -= dt * speed;
        if (st.z <= 0.03) { st.x = env.rnd() * 2 - 1; st.y = env.rnd() * 2 - 1; st.z = 0.5 + env.rnd() * 0.5; }
        const x = s.cols / 2 + (st.x / st.z) * s.cols * 0.5, y = s.rows / 2 + (st.y / st.z) * s.rows * 0.5;
        if (y < 1 || y >= s.rows - 1) continue;
        if (st.z < 0.3) {
          const ax = Math.abs(st.x) * 2, ay = Math.abs(st.y);
          s.put(x - Math.sign(st.x) * (ax > ay ? 1 : 0), y - Math.sign(st.y) * (ay >= ax ? 1 : 0), ax > ay * 2 ? '─' : ay > ax * 2 ? '│' : st.x * st.y > 0 ? '\\' : '/', TONE.dim);
        }
        s.put(x, y, st.z < 0.25 ? '*' : st.z < 0.55 ? '+' : '·', st.z < 0.25 ? TONE.bright : st.z < 0.55 ? TONE.text : TONE.dim);
      }
      s.text(1, 0, 'HANSA NAV', TONE.accent); s.right(0, 'next stop: TAU CETI, 11.9 ly', TONE.dim);
      s.text(1, s.rows - 1, 'are we there yet:', TONE.dim); s.text(19, s.rows - 1, 'no', TONE.err);
      s.right(s.rows - 1, `asked ${1204 + Math.floor(t / 3)} times`, TONE.dim);
    };
  },
};
export default saver;
