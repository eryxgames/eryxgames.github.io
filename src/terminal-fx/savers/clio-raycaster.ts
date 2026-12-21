// CLIo: a walk through a RØØTLESS level, drawn the way CLIo draws it. Nobody is holding the keys.
import { TONE } from '../screen';
import type { Saver } from '../types';

const MAP = [
  '################',
  '#..............#',
  '#.##.####.##.#.#',
  '#.#........#...#',
  '#.#.######.#.#.#',
  '#...#....#...#.#',
  '#.#.#.##.#.#...#',
  '#.#......#.#.#.#',
  '#..............#',
  '################',
];
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const open = (x: number, y: number) => MAP[y]?.[x] === '.';
const saver: Saver = {
  name: 'CLIo: RØØTLESS', kind: 'game', fps: 18,
  start(s) {
    let cx = 1, cy = 1, dir = 0, nx = 2, ny = 1, prog = 0, angle = 0, steps = 0;
    return (t, dt) => {
      prog += dt * 2.1;
      if (prog >= 1) {
        prog -= 1; cx = nx; cy = ny; steps++;
        for (const turn of [3, 0, 1, 2]) { // keep a hand on the left wall
          const d = (dir + turn) % 4;
          if (open(cx + DIRS[d][0], cy + DIRS[d][1])) { dir = d; break; }
        }
        nx = cx + DIRS[dir][0]; ny = cy + DIRS[dir][1];
      }
      let want = (dir * Math.PI) / 2 - angle;
      want = Math.atan2(Math.sin(want), Math.cos(want));
      angle += want * Math.min(1, dt * 6);
      const px = cx + 0.5 + (nx - cx) * prog, py = cy + 0.5 + (ny - cy) * prog;
      const view = s.rows - 2, mid = 1 + view / 2;
      let lastHit = -1;
      for (let x = 0; x < s.cols; x++) {
        const ra = angle + (x / s.cols - 0.5) * 1.15, rx = Math.cos(ra), ry = Math.sin(ra);
        let dist = 0, side = 0, hit = -1, lx = Math.floor(px), u = 0;
        while (dist < 12) {
          dist += 0.03;
          const mx = Math.floor(px + rx * dist), my = Math.floor(py + ry * dist);
          if (MAP[my]?.[mx] !== '.') { side = mx !== lx ? 0 : 1; hit = (my * 16 + mx) * 2 + side; u = side ? px + rx * dist : py + ry * dist; break; }
          lx = mx;
        }
        const d = dist * Math.cos(ra - angle), half = (view * 0.62) / d;
        const edge = x > 0 && hit !== lastHit; // a corner between two walls
        lastHit = hit;
        const near = d < 1.6 ? 0 : d < 3 ? 1 : d < 5 ? 2 : 3;
        const color = (side ? ['#8f78ff', '#7B61FF', '#5f4bc8', '#43358f'] : ['#6a55d8', '#5645b8', '#43358f', '#2f2566'])[near];
        for (let y = 1; y <= view; y++) {
          const off = y + 0.5 - mid;
          if (Math.abs(off) < half) {
            // brickwork, so the walls read as walls
            const row = Math.floor((off / half + 1) * 2.5), brick = (Math.floor((u - Math.floor(u)) * 4 + row * 0.5) + row) % 2;
            s.put(x, y, edge ? '│' : near > 2 ? '░' : brick ? '▓▒░'[near] : '█▓▒'[near], edge ? '#c9bcff' : color);
          }
          else if (off > 0) s.put(x, y, off > view * 0.36 ? ':' : '.', '#2f3340');
          else if ((x + y * 3) % 11 === 0 && off < -view * 0.3) s.put(x, y, '·', '#22252f');
        }
      }
      s.text(1, 0, 'CLIo', TONE.accent); s.text(6, 0, 'RØØTLESS  E1M1: BOOT SECTOR', TONE.text);
      s.text(1, s.rows - 1, 'HP 100  AMMO 50', TONE.ok); s.right(s.rows - 1, `you step, the monsters step  ·  ${steps}`, TONE.dim);
    };
  },
};
export default saver;
