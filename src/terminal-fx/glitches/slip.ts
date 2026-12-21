// A band of the picture slips sideways, like a tape losing tracking.
import type { Glitch } from '../types';
import { wait } from '../types';
import { lines } from '../glitch-util';

const glitch: Glitch = {
  min: 1,
  weight: 2,
  async dom({ output, rand }) {
    const ls = lines(output);
    if (!ls.length) return;
    const start = Math.floor(rand() * ls.length);
    const band = ls.slice(start, start + 1 + Math.floor(rand() * 4));
    try {
      for (let k = 0; k < 3; k++) {
        const dx = Math.round((rand() - 0.5) * 24);
        band.forEach((l, i) => (l.style.transform = `translateX(${dx + i * (rand() < 0.5 ? 2 : -2)}px)`));
        await wait(50 + rand() * 90);
      }
    } finally {
      band.forEach((l) => (l.style.transform = ''));
    }
  },
  screen(g, rand) {
    const y0 = Math.floor(rand() * g.rows), h = 1 + Math.floor(rand() * 4);
    const dx = Math.round((rand() - 0.5) * 10);
    for (let y = y0; y < Math.min(g.rows, y0 + h); y++) {
      const ch = g.ch.slice(y * g.cols, (y + 1) * g.cols), fg = g.fg.slice(y * g.cols, (y + 1) * g.cols), bg = g.bg.slice(y * g.cols, (y + 1) * g.cols);
      for (let x = 0; x < g.cols; x++) {
        const s = (((x - dx) % g.cols) + g.cols) % g.cols;
        g.ch[y * g.cols + x] = ch[s]; g.fg[y * g.cols + x] = fg[s]; g.bg[y * g.cols + x] = bg[s];
      }
    }
  },
};
export default glitch;
