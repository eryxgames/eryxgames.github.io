// The colours come apart: red one way, cyan the other.
import type { Glitch } from '../types';
import { wait } from '../types';

const glitch: Glitch = {
  min: 1,
  weight: 2,
  async dom({ mount, rand }) {
    mount.classList.add('eryx-term--split');
    try { await wait(180 + rand() * 320); } finally { mount.classList.remove('eryx-term--split'); }
  },
  screen(g, rand) {
    const tint = rand() < 0.5 ? '#ff3b6b' : '#3bf0ff';
    for (let i = 0; i < g.ch.length; i++) if (g.ch[i] !== ' ' && rand() < 0.3) g.fg[i] = tint;
  },
};
export default glitch;
