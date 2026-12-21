// The three suns of Eryxia as a real three-body problem. In the Athe season they keep the one
// stable figure-of-eight orbit; in the Nyx season a nudge sends them into chaos.
import { Dots, TONE } from '../screen';
import type { Saver } from '../types';

const NAMES = ['ATHE', 'NYX', 'KHAO'], COLORS = ['#ffd866', '#b58cff', '#ff7a6a'];
const saver: Saver = {
  name: 'Three suns', kind: 'science', fps: 20,
  start(s, env) {
    const d = new Dots(s);
    let p: number[][], v: number[][], trail: number[][][], chaos: boolean, until: number;
    const reset = (t: number) => {
      const vx = -0.93240737, vy = -0.86473146;
      p = [[0.97000436, -0.24308753], [-0.97000436, 0.24308753], [0, 0]];
      v = [[-vx / 2, -vy / 2], [-vx / 2, -vy / 2], [vx, vy]];
      trail = [[], [], []]; chaos = false; until = t + 13;
    };
    reset(0);
    const acc = () => p.map((a, i) => {
      let ax = 0, ay = 0;
      p.forEach((b, j) => { if (i === j) return; const dx = b[0] - a[0], dy = b[1] - a[1], r = Math.pow(dx * dx + dy * dy + 0.002, 1.5); ax += dx / r; ay += dy / r; });
      return [ax, ay];
    });
    return (t) => {
      if (t > until) {
        if (chaos) reset(t); else { chaos = true; until = t + 15; v[1][0] += 0.34; v[1][1] -= 0.22; }
      }
      const h = 0.004;
      for (let k = 0; k < 18; k++) {
        let a = acc();
        for (let i = 0; i < 3; i++) { v[i][0] += a[i][0] * h / 2; v[i][1] += a[i][1] * h / 2; p[i][0] += v[i][0] * h; p[i][1] += v[i][1] * h; }
        a = acc();
        for (let i = 0; i < 3; i++) { v[i][0] += a[i][0] * h / 2; v[i][1] += a[i][1] * h / 2; }
      }
      const mx = (p[0][0] + p[1][0] + p[2][0]) / 3, my = (p[0][1] + p[1][1] + p[2][1]) / 3;
      if (chaos && p.some((b) => Math.hypot(b[0] - mx, b[1] - my) > 3.4)) until = Math.min(until, t + 0.8);
      const sc = Math.min(d.w * 0.36, d.h * 0.9), ox = d.w / 2, oy = d.h / 2;
      d.clear();
      p.forEach((b, i) => {
        trail[i].push([b[0] - mx, b[1] - my]); if (trail[i].length > 150) trail[i].shift();
        trail[i].forEach(([x, y], n) => { if (n > 75 || n % 2 === 0) d.set(ox + x * sc, oy + y * sc, COLORS[i]); });
      });
      d.blit();
      p.forEach((b, i) => {
        const x = Math.floor((ox + (b[0] - mx) * sc) / 2), y = Math.floor((oy + (b[1] - my) * sc) / 4);
        s.put(x, y, '●', COLORS[i]); s.text(x + 2, y, NAMES[i], TONE.dim);
      });
      s.text(1, 0, 'GW ORIONIS', TONE.accent); s.right(0, 'three suns, 1,330 ly', TONE.dim);
      s.center(s.rows - 1, chaos ? 'NYX SEASON  ·  chaos cycle rising' : 'ATHE SEASON  ·  the orbit holds', chaos ? TONE.err : TONE.ok);
    };
  },
};
export default saver;
