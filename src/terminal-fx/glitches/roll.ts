// The picture loses its vertical hold and rolls.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 2, weight: 2,
  async run(c) {
    const g = c.ghost();
    for (const y of [-18, -52, -88, 70, 34, 12, -6, 0]) {
      g.el.style.transform = `translateY(${y}%) skewX(${(Math.random() - 0.5) * 6}deg)`;
      g.el.style.opacity = y ? '0.8' : '1';
      await c.sleep(42);
    }
  },
  // on a running screensaver: the picture rolls down once
  screen(g, _rand, k) {
    const by = Math.floor(k * g.rows);
    if (!by) return;
    const n = g.cols * by;
    g.ch = g.ch.slice(-n).concat(g.ch.slice(0, -n));
    g.fg = g.fg.slice(-n).concat(g.fg.slice(0, -n));
    g.bg = g.bg.slice(-n).concat(g.bg.slice(0, -n));
    for (let x = 0; x < g.cols; x++) { g.ch[(by - 1) * g.cols + x] = '▀'; g.fg[(by - 1) * g.cols + x] = '#222'; }
  },
};
export default glitch;
