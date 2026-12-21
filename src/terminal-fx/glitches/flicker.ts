// The picture dims and jumps for a moment.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 1, weight: 3,
  async run(c) {
    for (let i = 0; i < 4 + c.level * 2; i++) {
      c.output.style.opacity = String(0.25 + Math.random() * 0.75);
      c.output.style.filter = Math.random() < 0.3 * c.level ? `hue-rotate(${Math.floor(Math.random() * 360)}deg) brightness(1.6)` : '';
      await c.sleep(30 + Math.random() * 60);
    }
    c.output.style.opacity = ''; c.output.style.filter = '';
  },
};
export default glitch;
