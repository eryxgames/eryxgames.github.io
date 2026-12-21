// A food plant: a press stamps nutrient cubes onto a belt. with: { label, counter }
import type { SceneSaver as Saver } from '../types';

const saver: Saver = {
  id: 'conveyor',
  name: 'Processing line',
  about: 'nutrient cubes, pressed',
  fps: 20,
  create({ g, rand, opts }) {
    const belt = g.rows - 5;
    const press = Math.floor(g.cols * 0.28);
    let cubes: { x: number; c: string }[] = [];
    let count = opts.counter ?? 1204330118;
    let last = -1;
    const COLS = ['#c8e07a', '#e0c07a', '#c8a0e0', '#7ae0c0'];
    return (t, dt) => {
      const cycle = (t % 1.6) / 1.6; // one stamp per 1.6 s
      const down = cycle < 0.25 ? cycle / 0.25 : cycle < 0.4 ? 1 : Math.max(0, 1 - (cycle - 0.4) / 0.3);
      const stroke = Math.round(down * (belt - 4));
      // the press
      for (let y = 0; y < stroke + 1; y++) g.text(press, y, '║', '#667');
      g.text(press - 2, stroke + 1, '▐███▌', '#9fb4c8');
      g.text(press - 2, 0, '▄▄▄▄▄', '#556');
      if (down >= 1 && last !== Math.floor(t / 1.6)) {
        last = Math.floor(t / 1.6);
        cubes.push({ x: press, c: COLS[Math.floor(rand() * COLS.length)] });
        count++;
      }
      // the belt
      const shift = Math.floor(t * 8) % 2;
      for (let x = 0; x < g.cols; x++) {
        g.set(x, belt + 1, (x + shift) % 2 ? '═' : '╪', '#445');
        g.set(x, belt + 2, (x + shift) % 4 === 0 ? 'o' : ' ', '#334');
      }
      cubes = cubes.filter((c) => { c.x += dt * 4; return c.x < g.cols; });
      for (const c of cubes) g.text(Math.floor(c.x), belt, '▣', c.c);
      g.text(g.cols - 9, belt - 1, '[CRATE]', '#556');
      g.text(1, g.rows - 1, `${opts.label ?? 'CUBES PRESSED'}: ${count.toLocaleString('en')}`, '#778');
    };
  },
};
export default saver;
