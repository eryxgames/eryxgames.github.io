// RØØTLESS attract mode: a raycast corridor walked by nobody in particular. A nod to CLIo's shooter.
import type { SceneSaver as Saver } from '../types';
import { mix } from '../grid';

const MAP = [
  '################',
  '#..............#',
  '#.##...#..###..#',
  '#.#....#....#..#',
  '#.#..#####..#..#',
  '#......#.......#',
  '###.#..#..#.####',
  '#...#.....#....#',
  '#.###..##.#.#..#',
  '#......#....#..#',
  '#..#...#.####..#',
  '#..............#',
  '################',
];
// The walk: corners of a loop through the open squares.
const ROUTE = [[1.5, 1.5], [5.5, 1.5], [5.5, 3.5], [3.5, 3.5], [3.5, 5.5], [5.5, 5.5], [5.5, 9.5], [1.5, 9.5], [1.5, 11.5], [14.5, 11.5], [14.5, 7.5], [11.5, 7.5], [11.5, 5.5], [14.5, 5.5], [14.5, 1.5]];

const wall = (x: number, y: number) => MAP[Math.floor(y)]?.[Math.floor(x)] !== '.';

const saver: Saver = {
  id: 'rootless',
  name: 'RØØTLESS',
  about: 'corridors, first person',
  fps: 20,
  create({ g }) {
    const hud = 1;
    const view = g.rows - hud;
    let leg = 0, along = 0;
    let ang = 0;
    return (t, dt) => {
      const [ax, ay] = ROUTE[leg], [bx, by] = ROUTE[(leg + 1) % ROUTE.length];
      const len = Math.hypot(bx - ax, by - ay);
      along += dt * 1.6;
      if (along >= len) { along = 0; leg = (leg + 1) % ROUTE.length; }
      const x = ax + ((bx - ax) * along) / len, y = ay + ((by - ay) * along) / len;
      const want = Math.atan2(by - ay, bx - ax);
      let d = want - ang;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      ang += d * Math.min(1, dt * 4);
      const fov = Math.PI / 3;
      for (let c = 0; c < g.cols; c++) {
        const ra = ang - fov / 2 + (fov * c) / g.cols;
        const dx = Math.cos(ra), dy = Math.sin(ra);
        let dist = 0, side = false, u = 0;
        while (dist < 16) {
          dist += 0.03;
          const hx = x + dx * dist, hy = y + dy * dist;
          if (wall(hx, hy)) { side = Math.abs(hx - Math.round(hx)) < Math.abs(hy - Math.round(hy)); u = side ? hy % 1 : hx % 1; break; }
        }
        const pd = dist * Math.cos(ra - ang);
        const hgt = Math.min(view, (view * 0.9) / Math.max(0.1, pd));
        const top = Math.floor((view - hgt) / 2), bot = Math.ceil((view + hgt) / 2);
        const shade = pd < 1.5 ? '█' : pd < 3 ? '▓' : pd < 5 ? '▒' : pd < 8 ? '░' : '·';
        const seam = u < 0.05 || u > 0.95;
        const col = mix(seam ? '#3a1a12' : side ? '#7a3a2a' : '#b0583a', '#120808', Math.min(1, pd / 10));
        for (let r = 0; r < view; r++) {
          if (r < top) continue; // ceiling: dark
          else if (r < bot) g.set(c, r, (r - top) % 4 === 3 && pd < 6 ? '▒' : shade, col);
          else {
            const f = (r - view / 2) / (view / 2);
            g.set(c, r, f > 0.75 ? '=' : f > 0.5 ? '-' : f > 0.25 ? '.' : ' ', mix('#201510', '#5a4030', f));
          }
        }
      }
      // the gun
      const gx = Math.floor(g.cols / 2) + Math.round(Math.sin(t * 6) * 1);
      g.text(gx - 2, view - 2, '▗█▖', '#888');
      g.text(gx - 3, view - 1, '▟███▙', '#666');
      g.blank(0, view, g.cols, hud, '#0b0b10');
      g.text(1, view, `RØØTLESS  HP 100  AMMO ${String(50 - (Math.floor(t) % 50)).padStart(2)}  E1M1`, '#ffaa33');
    };
  },
};
export default saver;
