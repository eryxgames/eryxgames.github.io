// The terminal gives up: the picture collapses to a line like an old tube switching off, a few
// words appear in the dark, and it comes back exactly as it was. The words are the game's
// `crash` lines in src/data/terminal-fx.ts.
import type { Glitch } from '../types';

const glitch: Glitch = {
  min: 3, weight: 1,
  async run(c) {
    const dark = c.layer('body');
    dark.style.background = 'rgba(2,3,8,.97)';
    dark.style.zIndex = '2';
    const g = c.ghost();
    g.el.style.transformOrigin = '50% 45%';
    await g.el.animate([{ transform: 'scale(1,1)', filter: 'brightness(1)' }, { transform: 'scale(1,.012)', filter: 'brightness(4)' }, { transform: 'scale(0,.012)', filter: 'brightness(6)' }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).finished;
    await c.sleep(650);
    const box = document.createElement('div');
    box.style.cssText = `position:absolute;left:12px;right:12px;top:${Math.round(dark.clientHeight * 0.3)}px;font:inherit;line-height:1.65`;
    dark.style.zIndex = '4';
    dark.appendChild(box);
    for (const text of c.crash) {
      const line = document.createElement('div');
      line.className = 'eryx-term__line';
      line.style.color = text.includes('FAIL') ? '#f66' : text.includes('OK') ? '#0f8' : '#777';
      line.textContent = text;
      box.appendChild(line);
      await c.sleep(330);
    }
    await c.sleep(900);
    dark.remove();
    await g.el.animate([{ transform: 'scale(1,.012)', filter: 'brightness(5)' }, { transform: 'scale(1,1)', filter: 'brightness(1)' }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).finished;
  },
};
export default glitch;
