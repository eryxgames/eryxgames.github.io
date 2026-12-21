// A double helix turning: a specimen from the Xenotikon.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';

const PAIR = ['#0f8', '#f66', '#4af', '#f90'];
const saver: Saver = {
  name: 'Xenotikon specimen', kind: 'science', fps: 20,
  start(s) {
    const d = new Dots(s);
    return (t) => {
      d.clear();
      const cy = d.h / 2, A = d.h * 0.26;
      for (let x = 2; x < d.w - 2; x++) {
        const ph = x * 0.105 - t * 1.8, y1 = cy + Math.sin(ph) * A, y2 = cy - Math.sin(ph) * A, front = Math.cos(ph) > 0;
        if (x % 7 === 0) { const c = PAIR[Math.floor(x / 7) % 4]; for (let y = Math.min(y1, y2) + 2; y < Math.max(y1, y2) - 1; y += Math.abs(y - cy) < 2 ? 3 : 1) d.set(x, y, y < cy ? c : PAIR[(Math.floor(x / 7) + 2) % 4]); }
        d.set(x, y1, front ? '#e8e8f0' : '#4a4a5a'); d.set(x, y2, front ? '#4a4a5a' : '#e8e8f0');
        if (front) d.set(x, y1 + 1, '#e8e8f0'); else d.set(x, y2 + 1, '#e8e8f0');
      }
      d.blit();
      s.text(1, 0, 'XENOTIKON', TONE.accent); s.right(0, 'specimen 0042', TONE.dim);
      s.text(1, s.rows - 2, `base pairs: ${(3100000 + Math.floor(t * 41)).toLocaleString('en-US')} and counting`, TONE.text);
      s.center(s.rows - 1, 'catalogue it before it catalogues you', TONE.dim);
    };
  },
};
export default saver;
