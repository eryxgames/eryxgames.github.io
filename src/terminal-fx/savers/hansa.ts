// Hauler Hansa: the needle convoy takes a very long time to pass. Module 4 is leaking.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';

const MODS = 22;
const saver: Saver = {
  name: 'Hauler Hansa', kind: 'ad',
  start(s, env) {
    const stars = Array.from({ length: 44 }, () => ({ x: env.rnd() * s.cols, y: 6 + Math.floor(env.rnd() * (s.rows - 12)), z: 0.3 + env.rnd() * 1.7 }));
    const head = '≈≈▐█▓══';
    let mid = head, top = ' '.repeat(head.length), bottom = top;
    for (let i = 1; i <= MODS; i++) { mid += `▐${i === 13 ? 'ca' : String(i).padStart(2, '0')}▌═`; top += '▄▄▄▄ '; bottom += '▀▀▀▀ '; }
    mid += '═══◆════━━━━━───────╌╌╌╌ ·';
    const len = mid.length;
    const y = Math.floor(s.rows / 2);
    return (t, dt) => {
      for (const st of stars) {
        st.x -= st.z * dt * 14; if (st.x < 0) st.x += s.cols;
        s.put(st.x, st.y, st.z > 1.4 ? '─' : st.z > 0.8 ? '-' : '·', st.z > 1.1 ? TONE.dim : TONE.rule);
      }
      const x0 = Math.floor((t * 7) % (len + s.cols + 12)) - len;
      s.text(x0, y - 1, top, '#56707a'); s.text(x0, y + 1, bottom, '#56707a');
      s.text(x0, y, mid, '#9fc4d0');
      s.text(x0, y, Math.floor(t * 9) % 2 ? '≈~' : '~≈', TONE.warn);
      const m = (i: number) => x0 + head.length + (i - 1) * 5 + 1;
      s.text(m(4), y, '04', TONE.warn);
      s.text(m(13), y, 'ca', TONE.ok); s.put(m(13) + 2, y, 't', TONE.ok);
      for (let k = 0; k < 5; k++) { // the leak
        const p = (t * 3 + k * 0.37) % 1.6;
        s.put(m(4) + 1 - p * 5 - k, y + 2 + p * 2, p > 1 ? '.' : ':', TONE.warn);
      }
      adChrome(s, t, env.ad!, { color: TONE.info });
    };
  },
};
export default saver;
