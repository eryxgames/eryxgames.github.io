// Lines slip sideways and split into red and blue.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 1, weight: 3,
  async run(c) {
    const g = c.ghost(), lines = g.lines.slice(-16);
    for (let step = 0; step < 3 + c.level * 2; step++) {
      lines.forEach((l) => { l.style.transform = ''; l.style.textShadow = ''; });
      for (let k = 0; k < 1 + c.level * 2; k++) {
        const l = lines[Math.floor(Math.random() * lines.length)];
        if (!l) break;
        l.style.transform = `translateX(${((Math.random() - 0.5) * (8 + c.level * 14)).toFixed(1)}px)`;
        l.style.textShadow = '2px 0 rgba(255,0,90,.75), -2px 0 rgba(0,220,255,.75)';
      }
      await c.sleep(45 + Math.random() * 70);
    }
  },
};
export default glitch;
