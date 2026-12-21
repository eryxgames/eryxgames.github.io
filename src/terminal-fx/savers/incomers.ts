// INCOMERS: a wave from the upcoming invaders game plays itself. The gun overheats and locks,
// and an incomer left with nobody beside it goes rogue.
import { TONE } from '../screen';
import type { Saver } from '../types';

const KINDS = [['/ö\\', '\\ö/'], ['{@}', '[@]'], ['<X>', '>X<'], ['(¤)', ')¤(']];
const LINES = ["They're just incoming.", 'A conditioning simulation by IN/CO.', 'Not an invasion. Enjoy the simulation.', 'Please remain in formation.', 'Survival is optional.'];
const saver: Saver = {
  name: 'INCOMERS', kind: 'game', fps: 20,
  start(s, env) {
    const nx = Math.max(4, Math.min(9, Math.floor((s.cols - 12) / 5))), ny = 4, floor = s.rows - 3;
    let alive: boolean[], fx: number, fy: number, dir: number, beatAt: number, step: number, px: number, heat: number, locked: boolean, over: number, msg: string;
    let shots: Array<{ x: number; y: number }>, bombs: Array<{ x: number; y: number }>, booms: Array<{ x: number; y: number; t: number }>;
    const reset = () => { alive = new Array(nx * ny).fill(true); fx = 2; fy = 2; dir = 1; beatAt = 0; step = 0; px = s.cols / 2; heat = 0; locked = false; over = 0; msg = ''; shots = []; bombs = []; booms = []; };
    reset();
    return (t, dt) => {
      const left = alive!.filter(Boolean).length;
      if (!over) {
        if (t > beatAt) {
          beatAt = t + 0.1 + 0.5 * (left / (nx * ny)); step++;
          const cols = alive!.map((a, i) => (a ? i % nx : -1)).filter((c) => c >= 0);
          const lo = Math.min(...cols), hi = Math.max(...cols);
          if ((dir > 0 && fx + hi * 5 + 3 >= s.cols - 1) || (dir < 0 && fx + lo * 5 <= 1)) { fy++; dir = -dir; } else fx += dir * 2;
          if (env.rnd() < 0.35 && cols.length) { const c = cols[Math.floor(env.rnd() * cols.length)]; let r = ny - 1; while (r > 0 && !alive![r * nx + c]) r--; bombs.push({ x: fx + c * 5 + 1, y: fy + r * 2 + 1 }); }
        }
        // the pilot aims under the lowest incomer nearest to it
        let target = px, best = 1e9;
        alive!.forEach((a, i) => { if (!a) return; const x = fx + (i % nx) * 5 + 1; const score = Math.abs(x - px) - Math.floor(i / nx) * 6; if (score < best) { best = score; target = x; } });
        const danger = bombs.find((b) => Math.abs(b.x - px) < 2 && b.y > floor - 5);
        if (danger) target = px + (px > s.cols / 2 ? -6 : 6);
        px += Math.max(-16 * dt, Math.min(16 * dt, target - px));
        heat = Math.max(0, heat - dt * 0.3);
        if (locked && heat < 0.35) locked = false;
        if (!locked && !danger && Math.abs(target - px) < 0.6 && shots.length < 2) { shots.push({ x: Math.round(px), y: floor - 1 }); heat += 0.24; if (heat >= 1) locked = true; }
        for (const sh of shots) {
          sh.y -= dt * 24;
          const c = Math.floor((sh.x - fx) / 5), r = Math.round((sh.y - fy) / 2), within = (sh.x - fx) - c * 5;
          if (c >= 0 && c < nx && r >= 0 && r < ny && within >= 0 && within < 3 && Math.abs(sh.y - fy - r * 2) < 0.7 && alive![r * nx + c]) { alive![r * nx + c] = false; booms.push({ x: fx + c * 5, y: fy + r * 2, t: t + 0.25 }); sh.y = -9; }
        }
        shots = shots.filter((sh) => sh.y > 0);
        for (const b of bombs) b.y += dt * 9;
        if (bombs.some((b) => b.y >= floor && Math.abs(b.x - px) < 1.6)) { over = t + 2.6; msg = 'PLATFORM PACIFIED. Enjoy the simulation.'; }
        bombs = bombs.filter((b) => b.y < floor + 1);
        if (!left) { over = t + 2.6; msg = 'FORMATION LOST. Please remain in formation.'; }
        else if (alive!.some((a, i) => a && fy + Math.floor(i / nx) * 2 >= floor - 1)) { over = t + 2.6; msg = 'PLATFORM PACIFIED. Enjoy the simulation.'; }
      } else if (t > over) reset();
      alive!.forEach((a, i) => {
        if (!a) return;
        const c = i % nx, r = Math.floor(i / nx);
        const rogue = left <= 6 && !(c > 0 && alive![i - 1]) && !(c < nx - 1 && alive![i + 1]);
        s.text(fx + c * 5, fy + r * 2, KINDS[r % KINDS.length][step % 2], rogue ? TONE.err : ['#b58cff', TONE.info, TONE.ok, TONE.warn][r % 4]);
      });
      for (const b of booms) if (t < b.t) s.text(b.x, b.y, '\\*/', TONE.bright);
      for (const sh of shots) s.put(sh.x, sh.y, '│', TONE.bright);
      for (const b of bombs) s.put(b.x, b.y, '!', TONE.err);
      s.text(Math.round(px) - 1, floor, over && msg.startsWith('PLAT') ? 'x*x' : '▟█▙', locked ? TONE.err : TONE.bright);
      s.text(0, floor + 1, '▔'.repeat(s.cols), TONE.rule);
      s.text(1, 0, 'INCOMERS', TONE.err); s.text(11, 0, 'HOLD h1', TONE.dim);
      const bar = Math.round(Math.min(1, heat) * 8);
      s.right(0, `HEAT ${'▓'.repeat(bar)}${'░'.repeat(8 - bar)} ${locked ? 'LOCKED' : '      '}`, locked ? TONE.err : TONE.warn);
      if (over) s.center(Math.floor(s.rows / 2), ` ${msg} `, TONE.bright);
      s.center(s.rows - 1, LINES[Math.floor(t / 4) % LINES.length], TONE.dim);
    };
  },
};
export default saver;
