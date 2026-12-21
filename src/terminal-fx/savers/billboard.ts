// A plain advert: logo, slogans and small print over a simple moving backdrop.
// A new company needs no code: add its words to `ads` in src/data/terminal-fx.ts and put
// { saver: 'billboard', ad: '<its key>' } in a pool.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { hash2 } from '../util';

const saver: Saver = {
  name: 'advert', kind: 'ad',
  start(s, env) {
    const ad = env.ad ?? { company: 'Your advert here', slogans: ['This space is for rent.', 'Enquire at the nearest airlock.'], fine: 'Add an entry to ads in src/data/terminal-fx.ts.' };
    return (t) => {
      const color = ad.color ?? TONE.accent;
      for (let y = 1; y < s.rows - 2; y++) for (let x = 0; x < s.cols; x++) {
        if (ad.backdrop === 'rain') { if (hash2(x, Math.floor(y - t * (6 + hash2(x, 1) * 8))) > 0.93) s.put(x, y, '│', TONE.rule); }
        else if (ad.backdrop === 'pulse') { const d = Math.hypot((x - s.cols / 2) / 2, y - s.rows / 2); if (Math.sin(d - t * 3) > 0.8) s.put(x, y, '·', TONE.dim); }
        else if (hash2(x, y) > 0.95) s.put(x, y, hash2(x + Math.floor(t * 2), y) > 0.5 ? '·' : '+', TONE.dim);
      }
      adChrome(s, t, ad, { color });
    };
  },
};
export default saver;
