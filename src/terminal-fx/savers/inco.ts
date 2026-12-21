// IN/CO: a recruiting poster that is working on you while you read it.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { big, bigWidth } from '../bigfont';

const WORDS = ['ENLIST', 'AGREE', 'SMILE', 'OBEY'];
const saver: Saver = {
  name: 'IN/CO', kind: 'ad',
  start(s, env) {
    const cx = s.cols / 2, cy = Math.floor(s.rows / 2) - 2;
    return (t) => {
      for (let y = 1; y < s.rows - 2; y++) for (let x = 0; x < s.cols; x++) {
        const dx = (x - cx) / 2, dy = y - cy;
        const v = Math.sin(Math.hypot(dx, dy) * 1.15 - t * 2.4 + Math.sin(Math.atan2(dy, dx) * 3 + t * 0.7) * 0.7);
        if (v > 0.82) s.put(x, y, '▒', '#5a1626'); else if (v > 0.5) s.put(x, y, '░', '#4a1220'); else if (v > 0.25) s.put(x, y, '·', '#3a0e1a');
      }
      const x = Math.floor(cx - bigWidth('IN/CO') / 2);
      s.fill(x - 2, cy - 3, bigWidth('IN/CO') + 4, 7, ' ');
      big(s, 'IN/CO', x, cy - 2, TONE.bright, 'full');
      s.center(cy + 5, ' INSTRUCTION & NEURO-CONDITIONING OFFICE ', TONE.err);
      // Now and then, for two frames, a suggestion.
      const k = Math.floor(t / 4.3);
      if (k > 0 && t - k * 4.3 < 0.14) {
        const w = WORDS[k % WORDS.length];
        s.fill(0, cy - 3, s.cols, 7, '▓', '#7a1c30');
        big(s, w, cx - bigWidth(w) / 2, cy - 2, TONE.bright, 'full');
      }
      adChrome(s, t, env.ad!, { color: TONE.err, logo: false });
    };
  },
};
export default saver;
