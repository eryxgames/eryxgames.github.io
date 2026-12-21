// Foopp: anything goes in, the same brick comes out.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';

const RAW = ['><>', '{@}', '~%~', '(?)', '<°)', '▟▙', 'd-b', '¿¡?', '=#='];
const FLAVOURS = ['BEIGE', 'GREY', 'LIMITED EDITION BEIGE'];
const saver: Saver = {
  name: 'Foopp', kind: 'ad',
  start(s, env) {
    const by = s.rows - 8, pc = Math.floor(s.cols / 2), gap = 12, span = Math.ceil((s.cols + 8) / gap) * gap;
    const beige = '#d8c48a';
    return (t) => {
      const shift = t * 6;
      let near = 99;
      for (let i = 0; i < span / gap; i++) {
        const x = ((shift + i * gap) % span) - 5;
        const lap = Math.floor((shift + i * gap) / span);
        near = Math.min(near, Math.abs(x + 1.5 - pc));
        if (x + 1.5 < pc) s.text(x, by - 1, RAW[(i * 3 + lap * 5) % RAW.length], TONE.text);
        else s.text(x, by - 1, '[▒▒]', beige);
      }
      for (let x = 0; x < s.cols; x++) {
        s.put(x, by, (((x - Math.floor(shift)) % 4) + 4) % 4 === 0 ? '╤' : '═', TONE.dim);
        if (x % 12 === 3) s.put(x, by + 1, '║', TONE.rule);
      }
      // the press
      s.sprite(pc - 5, by - 6, ['┌────────┐', '│ FOOPP  │', '└─┬────┬─┘'], beige);
      s.put(pc + 2, by - 5, Math.floor(t * 4) % 2 ? '●' : '○', TONE.ok);
      const ext = near < 1.3 ? 2 : near < 2.8 ? 1 : 0;
      for (let j = 0; j < ext; j++) s.text(pc - 2, by - 3 + j, ' ██ ', TONE.dim);
      if (ext) s.text(pc - 3, by - 4 + ext, '▄████▄', TONE.text);
      if (ext === 2) { s.put(pc - 5, by - 2, '°', TONE.dim); s.put(pc + 4, by - 2, '°', TONE.dim); }
      s.text(2, by + 2, `UNITS ${String(48211 + Math.floor(shift / gap)).padStart(7, '0')}`, TONE.ok);
      s.right(by + 2, `FLAVOUR: ${FLAVOURS[Math.floor(t / 4) % 3]}`, beige);
      adChrome(s, t, env.ad!, { color: beige });
    };
  },
};
export default saver;
