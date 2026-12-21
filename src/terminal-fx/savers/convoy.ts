// A Hauler Hansa convoy crossing the stars, cargo modules and all. with: { captions, ships }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const CARGO = ['#f90', '#4af', '#0f8', '#e8e8e0', '#ff6a5a', '#ffd84a'];

const saver: Saver = {
  id: 'convoy',
  name: 'Convoy',
  about: 'Hauler Hansa, outbound',
  fps: 20,
  create({ g, rand, opts }) {
    const stars = Array.from({ length: Math.round(g.cols * g.rows * 0.08) }, () => ({ x: rand() * g.cols, y: rand() * g.rows, l: 1 + Math.floor(rand() * 3) }));
    const n = opts.ships ?? 4;
    const ships = Array.from({ length: n }, (_, i) => ({
      x: -i * 22 - rand() * 6,
      y: 2 + Math.floor(((g.rows - 6) * (i + 0.5)) / n + (rand() - 0.5) * 2),
      mods: 2 + Math.floor(rand() * 4),
      cols: Array.from({ length: 6 }, () => CARGO[Math.floor(rand() * CARGO.length)]),
      v: 2.2 + rand() * 1.2,
      id: 'HH-' + String(100 + Math.floor(rand() * 900)),
    }));
    const captions: string[] = opts.captions ?? ['CONVOY HH-0417 · OUTBOUND', 'ETA: 2,940 years'];
    return (t, dt) => {
      for (const s of stars) {
        s.x -= dt * s.l * 1.2;
        if (s.x < 0) { s.x += g.cols; s.y = rand() * g.rows; }
        g.set(s.x, s.y, s.l === 3 ? '·' : '.', s.l === 3 ? '#667' : '#334');
      }
      for (const sh of ships) {
        sh.x += dt * sh.v;
        const len = 4 + sh.mods * 3 + 3;
        if (sh.x > g.cols + 2) sh.x = -len - rand() * 10;
        const x = Math.floor(sh.x), y = sh.y;
        const flick = Math.sin(t * 20 + sh.y) > 0;
        // exhaust, modules, bridge
        g.text(x, y + 1, flick ? '≈≈' : '~≈', mix('#4af', '#fff', flick ? 0.4 : 0));
        g.set(x + 2, y + 1, '▐', '#9fb4c8');
        for (let m = 0; m < sh.mods; m++) {
          g.text(x + 3 + m * 3, y + 1, '▓▓', sh.cols[m]);
          g.set(x + 5 + m * 3, y + 1, '▌', '#9fb4c8');
          g.text(x + 3 + m * 3, y, '▄▄▄', '#6a7a8a');
          g.text(x + 3 + m * 3, y + 2, '▀▀▀', '#6a7a8a');
        }
        const b = x + 3 + sh.mods * 3;
        g.text(b, y, '▗▖', '#9fb4c8');
        g.text(b, y + 1, '██▶', '#c8d4e0');
        g.text(b, y + 2, '▝▘', '#9fb4c8');
        g.text(x + 3, y - 1, sh.id, '#445');
      }
      g.center(g.rows - 1, captions[Math.floor(t / 5) % captions.length], '#889');
    };
  },
};
export default saver;
