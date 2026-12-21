// Interfering waves. The readout calls it dark matter.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { hsl } from '../util';

const saver: Saver = {
  name: 'Dark matter readings', kind: 'science',
  start(s) {
    return (t) => {
      const cx = s.cols / 2 + Math.sin(t * 0.4) * 12, cy = s.rows / 2 + Math.cos(t * 0.5) * 4;
      for (let y = 1; y < s.rows - 1; y++) for (let x = 0; x < s.cols; x++) {
        const v = (Math.sin(x * 0.13 + t) + Math.sin(y * 0.27 - t * 1.3) + Math.sin((x + y * 2) * 0.09 + t * 0.7) + Math.sin(Math.hypot((x - cx) / 2, y - cy) * 0.55 - t * 1.6)) / 8 + 0.5;
        if (v > 0.22) s.put(x, y, ' ·░▒▓█'[Math.min(5, Math.floor(v * 6.4))], hsl(245 + v * 95, 85, 22 + v * 42));
      }
      s.text(1, 0, 'DARK MATTER READINGS', TONE.accent);
      s.right(0, Math.floor(t * 2) % 2 ? 'HIGH' : '    ', TONE.warn);
      s.center(s.rows - 1, 'this is normal. this has always been normal', TONE.dim);
    };
  },
};
export default saver;
