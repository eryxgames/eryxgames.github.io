// The title bar scrambles, says something else for a moment, and settles back.
// The other titles are the game's `titles` in src/data/terminal-fx.ts.
import type { Glitch } from '../types';

const JUNK = '▓▒░#%&@$?/\\|<>=+*';
const scramble = (text: string, p: number) => [...text].map((ch) => (ch !== ' ' && Math.random() < p ? JUNK[Math.floor(Math.random() * JUNK.length)] : ch)).join('');
const glitch: Glitch = {
  min: 1, weight: 2,
  async run(c) {
    const other = c.titles.length ? c.titles[Math.floor(Math.random() * c.titles.length)] : c.baseTitle;
    for (let i = 0; i < 6; i++) { c.titleEl.textContent = scramble(c.baseTitle, 0.15 + i * 0.12); await c.sleep(50); }
    for (let i = 5; i >= 0; i--) { c.titleEl.textContent = scramble(other, i * 0.14); await c.sleep(50); }
    if (other !== c.baseTitle) {
      await c.sleep(1700);
      for (let i = 0; i < 5; i++) { c.titleEl.textContent = scramble(i < 3 ? other : c.baseTitle, 0.5); await c.sleep(50); }
    }
    c.titleEl.textContent = c.baseTitle;
  },
};
export default glitch;
