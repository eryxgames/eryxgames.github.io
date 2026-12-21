// A line nobody typed appears, stays a moment, and is gone. The words are the game's
// `whispers` in src/data/terminal-fx.ts.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 1, weight: 3,
  async run(c) {
    if (!c.whispers.length) return;
    const text = c.whispers[Math.floor(Math.random() * c.whispers.length)];
    const g = c.ghost();
    const line = document.createElement('div');
    line.className = 'eryx-term__line';
    line.style.color = '#f66'; line.style.textShadow = '0 0 6px rgba(255,80,80,.5)';
    g.el.appendChild(line);
    for (let i = 1; i <= text.length; i++) {
      line.textContent = text.slice(0, i) + (i < text.length ? '▋' : '');
      g.el.scrollTop = g.el.scrollHeight;
      await c.sleep(24 + Math.random() * 30);
    }
    await c.sleep(1500);
    for (let i = text.length; i >= 0; i -= 3) { line.textContent = text.slice(0, i); await c.sleep(16); }
  },
};
export default glitch;
