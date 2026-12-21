// INCOMERS attract mode: an IN/CO formation marches down to a beat that quickens as it thins,
// and a platform holds the line. Sprites from the INCOMERS game (games/incomers/sprites.json, small size).
// with: { captions }
import type { SceneSaver as Saver } from '../types';

const KINDS: { rows: string[][]; pal: Record<string, string> }[] = [
  { rows: [['.wwww.', 'wewwew', 'wwwwww', 'w.ww.w'], ['.wwww.', 'wewwew', 'wwwwww', '.w..w.']], pal: { w: '#e8e8e0', e: '#40c8ff' } }, // grunt
  { rows: [['w....w', 'wwwwww', '.weew.', '..ww..'], ['......', 'wwwwww', '.weew.', '..ww..']], pal: { w: '#ff6a5a', e: '#ffe0d0' } }, // diver
  { rows: [['e.ee.e', '.wwww.', 'w.ww.w', '.w..w.'], ['..ee..', '.wwww.', 'w.ww.w', 'w....w']], pal: { w: '#b07cff', e: '#f0d8ff' } }, // jammer
];
const PLATFORM = ['..w..', '.www.', 'wwwww'];

const saver: Saver = {
  id: 'incomers-march',
  name: 'INCOMERS',
  about: 'IN/CO module HOLD, attract mode',
  fps: 20,
  create({ g, pix, rand, opts }) {
    const captions: string[] = opts.captions ?? ['Please remain in formation.', 'Survival is optional.', 'Not an invasion.', 'Enjoy the simulation.'];
    const cols = Math.max(3, Math.min(7, Math.floor((pix.w - 6) / 8)));
    const rowsN = Math.min(4, Math.max(1, Math.floor((pix.h - 14) / 7))); // leave room for the platform
    let inv: { c: number; r: number; alive: boolean; kind: number }[] = [];
    let ox = 2, oy = 4, dir = 1, beat = 0, beatT = 0, frame = 0, score = 0, px = pix.w / 2;
    let shots: { x: number; y: number; up: boolean }[] = [];
    let booms: { x: number; y: number; t: number }[] = [];
    const wave = () => {
      inv = [];
      for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) inv.push({ c, r, alive: true, kind: r === 0 ? 2 : r === 1 ? 1 : 0 });
      ox = 2; oy = pix.h > 30 ? 4 : 2; dir = 1;
    };
    wave();
    return (t, dt) => {
      const alive = inv.filter((i) => i.alive);
      if (!alive.length || oy + rowsN * 7 > pix.h - 10) wave();
      // the beat quickens as the formation thins
      beatT += dt;
      const period = 0.12 + 0.5 * (alive.length / inv.length);
      if (beatT > period) {
        beatT = 0; beat++; frame ^= 1;
        const minC = Math.min(...alive.map((i) => i.c)), maxC = Math.max(...alive.map((i) => i.c));
        const left = ox + minC * 8, right = ox + maxC * 8 + 6;
        if ((dir > 0 && right + 1 >= pix.w) || (dir < 0 && left - 1 < 0)) { dir = -dir; oy += 2; }
        else ox += dir;
        if (rand() < 0.35 && alive.length) {
          const s = alive[Math.floor(rand() * alive.length)];
          shots.push({ x: ox + s.c * 8 + 3, y: oy + s.r * 7 + 4, up: false });
        }
      }
      // the platform follows the nearest invader and fires
      const target = alive.length ? ox + alive[Math.floor((t * 0.7) % alive.length)].c * 8 + 3 : pix.w / 2;
      px += Math.sign(target - px) * Math.min(Math.abs(target - px), dt * 18);
      if (!shots.some((s) => s.up) && rand() < 0.12) shots.push({ x: Math.round(px), y: pix.h - 9, up: true });
      shots = shots.filter((s) => {
        s.y += (s.up ? -1 : 0.5) * dt * 40;
        if (s.up) {
          const hit = alive.find((i) => { const ix = ox + i.c * 8, iy = oy + i.r * 7; return s.x >= ix && s.x < ix + 6 && s.y >= iy && s.y < iy + 4; });
          if (hit) { hit.alive = false; score += [10, 25, 50][hit.kind]; booms.push({ x: ox + hit.c * 8 + 3, y: oy + hit.r * 7 + 2, t: 0 }); return false; }
        }
        return s.y > 2 && s.y < pix.h - 5;
      });
      for (const i of inv) {
        if (!i.alive) continue;
        const k = KINDS[i.kind];
        pix.sprite(ox + i.c * 8, oy + i.r * 7, k.rows[frame], k.pal);
      }
      for (const s of shots) { pix.set(s.x, s.y, s.up ? '#ffd84a' : '#ff6a5a'); pix.set(s.x, s.y + 1, s.up ? '#ffd84a' : '#ff6a5a'); }
      pix.sprite(Math.round(px) - 2, pix.h - 8, PLATFORM, { w: '#40c8ff' });
      pix.flush();
      booms = booms.filter((b) => { b.t += dt; return b.t < 0.4; });
      for (const b of booms) g.set(b.x, Math.floor(b.y / 2), b.t < 0.2 ? '*' : '·', '#ffd84a');
      g.text(1, 0, 'IN/CO  ·  MODULE HOLD', '#40c8ff');
      const sc = 'SCORE ' + String(score).padStart(5, '0');
      g.text(g.cols - sc.length - 1, 0, sc, '#e8e8e0');
      for (let x = 0; x < g.cols; x++) g.set(x, g.rows - 2, '▔', '#2a3a4a');
      g.center(g.rows - 1, captions[Math.floor(t / 4) % captions.length], '#778');
    };
  },
};
export default saver;
