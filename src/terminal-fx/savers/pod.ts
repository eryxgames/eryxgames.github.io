// A stasis pod, frosted, with a very slow heart. with: { vitals: [] }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'pod',
  name: 'Stasis pod',
  about: 'someone rich, asleep',
  fps: 20,
  create({ g, dots, rand, opts }) {
    const frost = Array.from({ length: Math.round(g.cols * 1.2) }, () => ({ x: rand() * g.cols, y: rand() * g.rows, v: 0.3 + rand() * 0.8 }));
    const vitals: string[] = opts.vitals ?? ['HEART 4 BPM', 'BODY 3 °C', 'NET WORTH ▲ 0.8%/yr', 'DREAM CHANNEL 7'];
    const w = Math.min(g.cols - 6, 40), h = 6;
    const x0 = Math.floor((g.cols - w) / 2), y0 = 2;
    return (t, dt) => {
      for (const f of frost) {
        f.y += dt * f.v; f.x += Math.sin(t + f.y) * dt * 0.3;
        if (f.y > g.rows) { f.y = 0; f.x = rand() * g.cols; }
        g.set(f.x, f.y, f.v > 0.8 ? '*' : '·', '#4a6a8a');
      }
      // the pod
      g.blank(x0, y0, w, h, '#060a12');
      g.box(x0, y0, w, h, '#9fd8ff');
      g.text(x0 + 2, y0, ' SARCO ', '#e8f6ff');
      for (let x = x0 + 2; x < x0 + w - 2; x++) for (let y = y0 + 1; y < y0 + h - 1; y++) {
        const n = Math.sin(x * 1.7 + y * 3.1 + t * 0.4) + Math.sin(x * 0.6 - t * 0.2);
        if (n > 1.5) g.set(x, y, n > 1.8 ? '*' : '·', '#5a8aa8');
      }
      g.center(y0 + 2, '(  -.-  )', '#c8e8ff');
      const z = Math.floor(t * 1.5) % 4;
      g.text(Math.floor(g.cols / 2) + 6, y0 + 1, 'z'.repeat(z), '#6a9ab8');
      // ECG, braille, one beat every 7 seconds or so
      const base = (y0 + h + 3) * 4;
      for (let x = 0; x < dots.w; x++) {
        const ph = ((t * 6 - x * 0.25) % 45 + 45) % 45;
        const yy = ph < 2 ? -6 * Math.sin((ph / 2) * Math.PI) : ph < 3 ? 3 : 0;
        dots.plot(x, base + yy, mix('#0a3a2a', '#0f8', x / dots.w));
      }
      dots.flush();
      g.center(g.rows - 1, vitals[Math.floor(t / 3) % vitals.length], '#7ab');
    };
  },
};
export default saver;
