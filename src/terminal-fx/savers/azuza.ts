// Azuza: fizz.
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { big, bigWidth } from '../bigfont';
import { hsl } from '../util';

const saver: Saver = {
  name: 'Azuza', kind: 'ad',
  start(s, env) {
    const bubbles = Array.from({ length: 46 }, () => ({ x: env.rnd() * s.cols, y: 1 + env.rnd() * (s.rows - 3), v: 2 + env.rnd() * 5, ph: env.rnd() * 6, big: env.rnd() }));
    const lx = Math.floor((s.cols - bigWidth('AZUZA') - 4) / 2), cy = Math.floor(s.rows / 2) - 4;
    return (t, dt) => {
      for (const b of bubbles) {
        b.y -= b.v * dt;
        if (b.y < 1.6) { s.put(b.x, 1, '*', '#e8ffff'); if (b.y < 1) { b.y = s.rows - 3; b.x = env.rnd() * s.cols; } continue; }
        s.put(b.x + Math.sin(t * 2 + b.ph) * 1.5, b.y, b.big > 0.8 ? 'O' : b.big > 0.45 ? 'o' : '°', b.big > 0.8 ? '#6fd6e8' : '#2f7f96');
      }
      [...'AZUZA'].forEach((c, i) => {
        const y = cy + Math.round(Math.sin(t * 3.2 + i * 0.9) * 1.3);
        big(s, c, lx + i * 5, y, hsl(t * 70 + i * 48, 100, 64), 'full');
      });
      s.center(cy + 8, ' S O D A   D O P E ', hsl(t * 70 + 180, 100, 70));
      adChrome(s, t, env.ad!, { color: '#ff5ad0', logo: false });
    };
  },
};
export default saver;
