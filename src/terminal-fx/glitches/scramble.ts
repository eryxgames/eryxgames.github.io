// Characters flicker into noise for a moment, then come back.
import type { Glitch } from '../types';
import { wait } from '../types';
import { NOISE, lines, texts, pick } from '../glitch-util';

const glitch: Glitch = {
  min: 1,
  weight: 3,
  async dom({ output, rand }) {
    const ls = lines(output);
    if (!ls.length) return;
    const chosen = Array.from({ length: 1 + Math.floor(rand() * 3) }, () => pick(ls, rand));
    const saved = chosen.flatMap((l) => texts(l));
    try {
      for (let k = 0; k < 2 + Math.floor(rand() * 3); k++) {
        for (const s of saved) {
          const a = Array.from(s.text);
          s.node.nodeValue = a.map((c) => (c !== ' ' && rand() < 0.35 ? pick(Array.from(NOISE), rand) : c)).join('');
        }
        await wait(60 + rand() * 120);
        for (const s of saved) s.node.nodeValue = s.text;
        await wait(40 + rand() * 160);
      }
    } finally {
      for (const s of saved) s.node.nodeValue = s.text;
    }
  },
  screen(g, rand) {
    const n = Math.floor(g.cols * g.rows * 0.04);
    for (let k = 0; k < n; k++) {
      const i = Math.floor(rand() * g.ch.length);
      g.ch[i] = NOISE[Math.floor(rand() * NOISE.length)];
    }
  },
};
export default glitch;
