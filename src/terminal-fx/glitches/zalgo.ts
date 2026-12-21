// Marks pile up on the letters of a line, then fall away.
import type { Glitch } from '../types';
import { wait } from '../types';
import { lines, texts, pick } from '../glitch-util';

const MARKS = Array.from({ length: 0x36f - 0x300 + 1 }, (_, i) => String.fromCharCode(0x300 + i));

const glitch: Glitch = {
  min: 2,
  weight: 1,
  async dom({ output, rand }) {
    const ls = lines(output);
    if (!ls.length) return;
    const saved = texts(pick(ls, rand));
    try {
      for (let k = 1; k <= 3; k++) {
        for (const s of saved) s.node.nodeValue = Array.from(s.text).map((c) => (c !== ' ' && rand() < 0.4 ? c + Array.from({ length: k }, () => pick(MARKS, rand)).join('') : c)).join('');
        await wait(90);
      }
      await wait(200 + rand() * 300);
    } finally {
      for (const s of saved) s.node.nodeValue = s.text;
    }
  },
};
export default glitch;
