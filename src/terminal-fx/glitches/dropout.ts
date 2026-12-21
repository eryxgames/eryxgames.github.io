// The signal drops out for a moment.
import type { Glitch } from '../types';
import { wait } from '../types';

const glitch: Glitch = {
  min: 2,
  weight: 1,
  async dom({ mount, rand }) {
    const veil = document.createElement('div');
    veil.className = 'eryx-term__veil';
    veil.textContent = rand() < 0.5 ? 'NO SIGNAL' : 'SIGNAL LOST';
    mount.appendChild(veil);
    try { await wait(220 + rand() * 500); } finally { veil.remove(); }
  },
  screen(g, rand) {
    const y0 = Math.floor(rand() * (g.rows - 2));
    for (let y = y0; y < y0 + 2; y++) for (let x = 0; x < g.cols; x++) {
      g.ch[y * g.cols + x] = rand() < 0.5 ? '░' : '▒';
      g.fg[y * g.cols + x] = '#334';
    }
  },
};
export default glitch;
