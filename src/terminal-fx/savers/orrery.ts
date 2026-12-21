// A small orrery: suns, planets and moons on tilted circular orbits, drawn in braille.
// with: { bodies: [{ name, colour, orbit, period, phase?, around?, size? }], captions: [] }
//   orbit is a fraction of the screen, period is seconds per turn, around is the index of the body it circles.
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

interface Body { name: string; colour: string; orbit: number; period: number; phase?: number; around?: number; size?: number; label?: boolean }

const ERYXIA: Body[] = [
  { name: 'Athe', colour: '#ffd27a', orbit: 0.07, period: 7, size: 2.2 },
  { name: 'Nyx', colour: '#b07cff', orbit: 0.07, period: 7, phase: Math.PI, size: 1.8 },
  { name: 'Khao', colour: '#ff6a5a', orbit: 0.92, period: 60, phase: 1, size: 2 },
  { name: 'Eryxia', colour: '#4af', orbit: 0.45, period: 22, phase: 2.4, size: 1.3 },
  { name: '', colour: '#778', orbit: 0.1, period: 5, around: 3, size: 0.6, label: false },
];

const saver: Saver = {
  id: 'orrery',
  name: 'Orrery',
  about: "a world's sky, wound like a clock",
  fps: 20,
  create({ g, dots, opts }) {
    const bodies: Body[] = opts.bodies ?? ERYXIA;
    const captions: string[] = opts.captions ?? ['GW ORIONIS: ATHE · NYX · KHAO', 'Season: Nyx. Chaos cycle rising.'];
    const tilt = opts.tilt ?? 0.42;
    const R = Math.min(dots.w * 0.48, (dots.h * 0.5) / tilt);
    const cx = dots.w / 2, cy = dots.h / 2 - 2;
    return (t) => {
      const pos: { x: number; y: number }[] = [];
      bodies.forEach((b, i) => {
        const a = (t / b.period) * Math.PI * 2 + (b.phase ?? 0);
        const c = b.around !== undefined ? pos[b.around] : { x: 0, y: 0 };
        const r = b.orbit * R;
        pos[i] = { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r };
        // the orbit
        const n = Math.max(16, Math.round(r * 1.2));
        for (let k = 0; k < n; k++) {
          const q = (k / n) * Math.PI * 2;
          if (b.orbit > 0.12 || b.around !== undefined) dots.plot(cx + c.x + Math.cos(q) * r, cy + (c.y + Math.sin(q) * r) * tilt, mix('#1a1d2b', b.colour, 0.25));
        }
      });
      bodies.forEach((b, i) => {
        const p = pos[i];
        const s = (b.size ?? 1) * 1.5;
        for (let dy = -s; dy <= s; dy += 0.5) for (let dx = -s * 1.1; dx <= s * 1.1; dx += 0.5) {
          if (dx * dx + dy * dy * 1.2 <= s * s) dots.plot(cx + p.x + dx, cy + p.y * tilt + dy, b.colour);
        }
      });
      dots.flush();
      bodies.forEach((b, i) => {
        if (b.label === false || !b.name) return;
        const p = pos[i];
        const gx = Math.round((cx + p.x) / 2), gy = Math.round((cy + p.y * tilt) / 4);
        const r = Math.ceil(((b.size ?? 1) * 1.5) / 2) + 1;
        // label beside the body, away from the centre so a close pair does not collide
        g.text(p.x < 0 ? gx - r - b.name.length : gx + r, gy - 1, b.name, mix('#000000', b.colour, 0.8));
      });
      const cap = captions[Math.floor(t / 6) % captions.length];
      g.center(g.rows - 1, cap, '#667');
    };
  },
};
export default saver;
