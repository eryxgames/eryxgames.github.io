// A ganglion of compute nodes passing pulses along its links. with: { colour, pulse, prefix }
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const saver: Saver = {
  id: 'neural',
  name: 'Ganglion',
  about: 'one synapse at a time',
  fps: 24,
  create({ g, dots, rand, opts }) {
    const base = opts.colour ?? '#2a7f8a', hot = opts.pulse ?? '#9ff8ff';
    const n = Math.max(8, Math.round((g.cols * g.rows) / 70));
    const nodes = Array.from({ length: n }, (_, i) => ({ x: 6 + rand() * (dots.w - 12), y: 6 + rand() * (dots.h - 14), heat: 0, name: (opts.prefix ?? 'G-') + (i + 1) }));
    // spread them a little apart
    for (let k = 0; k < 60; k++) for (const a of nodes) for (const b of nodes) {
      if (a === b) continue;
      const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1;
      if (d < 22) { a.x += (dx / d) * 0.6; a.y += (dy / d) * 0.6; }
      a.x = Math.max(4, Math.min(dots.w - 4, a.x)); a.y = Math.max(4, Math.min(dots.h - 10, a.y));
    }
    const links: [number, number][] = [];
    nodes.forEach((a, i) => {
      nodes.map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) })).filter((o) => o.j !== i).sort((p, q) => p.d - q.d).slice(0, 2)
        .forEach((o) => { if (!links.some(([p, q]) => (p === o.j && q === i) || (p === i && q === o.j))) links.push([i, o.j]); });
    });
    let pulses: { l: number; k: number; back: boolean }[] = [];
    let thoughts = 0;
    return (t, dt) => {
      if (rand() < 0.25) pulses.push({ l: Math.floor(rand() * links.length), k: 0, back: rand() < 0.5 });
      for (const [a, b] of links) dots.line(nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, mix('#0b1a20', base, 0.6));
      pulses = pulses.filter((p) => {
        p.k += dt * 1.4;
        const [a, b] = links[p.l];
        const A = nodes[p.back ? b : a], B = nodes[p.back ? a : b];
        if (p.k >= 1) { B.heat = 1; thoughts++; return false; }
        for (let s = -0.06; s <= 0; s += 0.02) {
          const q = Math.max(0, p.k + s);
          dots.plot(A.x + (B.x - A.x) * q, A.y + (B.y - A.y) * q, hot);
        }
        return true;
      });
      dots.flush();
      for (const nd of nodes) {
        nd.heat = Math.max(0, nd.heat - dt * 1.5);
        const x = Math.floor(nd.x / 2), y = Math.floor(nd.y / 4);
        g.set(x, y, nd.heat > 0.3 ? '◉' : '○', mix(base, hot, nd.heat));
        if (nd.heat > 0.6) g.text(x + 2, y, nd.name, '#557');
      }
      g.text(1, g.rows - 1, `thoughts: ${thoughts.toLocaleString('en')}`, '#445');
    };
  },
};
export default saver;
