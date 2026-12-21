// Bands of static across the screen.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 1, weight: 2,
  async run(c) {
    const s = c.screen(c.layer('output'));
    for (let f = 0; f < 4 + c.level * 2; f++) {
      s.clear();
      for (let b = 0; b < c.level; b++) {
        const y = Math.floor(Math.random() * s.rows), h = 1 + Math.floor(Math.random() * (1 + c.level));
        for (let j = y; j < y + h; j++) for (let x = 0; x < s.cols; x++) if (Math.random() < 0.6) s.put(x, j, '░▒▓█'[Math.floor(Math.random() * 4)], Math.random() < 0.5 ? '#777' : '#333');
      }
      s.render();
      await c.sleep(55);
    }
  },
};
export default glitch;
