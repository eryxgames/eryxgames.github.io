// Neurodroid: a ganglion thinking, in metric.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { pick, rng } from '../util';

const THOUGHTS = ['10', '100', '1 000', '0.1', '10²', 'kg?', 'm/s', '7.000', 'ok', '1 l', '°C', '0'];
const saver: Saver = {
  name: 'Neurodroid', kind: 'ad',
  start(s, env) {
    const d = new Dots(s), r = rng(7);
    const y0 = 6 * 4, y1 = (s.rows - 6) * 4;
    const nodes = Array.from({ length: 13 }, (_, i) => ({ x: 8 + ((i % 5) + 0.15 + r() * 0.7) * ((d.w - 16) / 5), y: y0 + 3 + (Math.floor(i / 5) + 0.1 + r() * 0.8) * ((y1 - y0 - 6) / 3), flash: 0, say: '' }));
    const edges: Array<[number, number]> = [];
    nodes.forEach((n, i) => {
      nodes.map((m, j) => ({ j, dist: Math.hypot(m.x - n.x, m.y - n.y) })).filter((e) => e.j !== i).sort((a, b) => a.dist - b.dist).slice(0, 2)
        .forEach(({ j }) => { if (!edges.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) edges.push([i, j]); });
    });
    const pulses: Array<{ e: number; p: number; back: boolean }> = [];
    return (t, dt) => {
      d.clear();
      for (const [a, b] of edges) d.line(nodes[a].x, nodes[a].y, nodes[b].x, nodes[b].y, '#24405e');
      while (pulses.length < 4) pulses.push({ e: Math.floor(env.rnd() * edges.length), p: 0, back: env.rnd() < 0.5 });
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pu = pulses[i]; pu.p += dt * 1.5;
        const [a, b] = pu.back ? [edges[pu.e][1], edges[pu.e][0]] : edges[pu.e];
        if (pu.p >= 1) {
          nodes[b].flash = 1; nodes[b].say = pick(THOUGHTS, env.rnd);
          pulses.splice(i, 1);
          edges.forEach(([m, n], e) => { if ((m === b || n === b) && e !== pu.e && pulses.length < 9 && env.rnd() < 0.6) pulses.push({ e, p: 0, back: n === b }); });
          continue;
        }
        const x = nodes[a].x + (nodes[b].x - nodes[a].x) * pu.p, y = nodes[a].y + (nodes[b].y - nodes[a].y) * pu.p;
        d.set(x, y, '#9fe0ff'); d.set(x + 1, y, '#9fe0ff'); d.set(x, y + 1, '#9fe0ff'); d.set(x + 1, y + 1, '#9fe0ff');
      }
      d.blit();
      for (const n of nodes) {
        n.flash = Math.max(0, n.flash - dt * 1.4);
        const x = Math.floor(n.x / 2), y = Math.floor(n.y / 4);
        s.put(x, y, '◉', n.flash > 0.5 ? TONE.bright : n.flash > 0 ? TONE.info : '#3b6ea8');
        if (n.flash > 0.25) s.text(x + 2, y, n.say, TONE.ok);
      }
      adChrome(s, t, env.ad!, { color: TONE.info });
    };
  },
};
export default saver;
