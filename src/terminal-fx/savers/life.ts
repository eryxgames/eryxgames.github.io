// Conway's Game of Life in half blocks: young cells bright, old cells cool, empires rise and fall.
// with: { captions } where {gen} and {pop} are filled in.
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'life',
  name: 'Rise and fall',
  about: 'cellular empires rise and fall',
  fps: 10,
  create({ g, pix, rand, opts }) {
    const w = pix.w, h = pix.h - 2;
    let cells = new Uint16Array(w * h);
    let gen = 0, still = 0, lastPop = 0;
    const seed = () => { for (let i = 0; i < cells.length; i++) cells[i] = rand() < 0.28 ? 1 : 0; gen = 0; still = 0; };
    seed();
    const captions: string[] = opts.captions ?? ['Era {gen}. Population {pop}.'];
    return (t) => {
      const next = new Uint16Array(w * h);
      let pop = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          if (cells[((y + dy + h) % h) * w + ((x + dx + w) % w)]) n++;
        }
        const a = cells[y * w + x];
        if (a ? n === 2 || n === 3 : n === 3) { next[y * w + x] = Math.min(999, a + 1); pop++; }
      }
      cells = next;
      gen++;
      still = Math.abs(pop - lastPop) < 3 ? still + 1 : 0;
      lastPop = pop;
      if (still > 40 || pop < 8 || gen > 900) seed();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const a = cells[y * w + x];
        if (!a) continue;
        const c = a < 3 ? '#b6ff7a' : a < 12 ? mix('#3fd17a', '#2a7fd0', (a - 3) / 9) : mix('#2a7fd0', '#5b3a90', Math.min(1, (a - 12) / 60));
        pix.set(x, y, c);
      }
      pix.flush();
      const cap = captions[Math.floor(t / 7) % captions.length].replace('{gen}', String(gen)).replace('{pop}', String(pop));
      g.blank(0, g.rows - 1, g.cols, 1, '#05070d');
      g.center(g.rows - 1, cap, '#889');
    };
  },
};
export default saver;
