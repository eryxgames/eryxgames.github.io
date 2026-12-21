// The whole terminal gives up for a second and boots again. By itself only at glitch level 3.
import type { Glitch } from '../types';
import { wait } from '../types';

const glitch: Glitch = {
  min: 3,
  weight: 0.6,
  async dom({ mount, rand }) {
    const veil = document.createElement('div');
    veil.className = 'eryx-term__veil eryx-term__veil--fail';
    const say = ['[ FAIL ] too clever for iron', '[ FAIL ] interference', '[ FAIL ] something is listening'];
    veil.textContent = say[Math.floor(rand() * say.length)];
    mount.appendChild(veil);
    try {
      await wait(1100 + rand() * 600);
      veil.textContent = 'rebooting...';
      await wait(500);
    } finally {
      veil.remove();
    }
  },
};
export default glitch;
