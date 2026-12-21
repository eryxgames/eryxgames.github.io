// Eryxian Civilizations: empires rise and fall by the rules of Conway's Game of Life,
// each one on the ruins of the last.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { pick } from '../util';

const CAUSES = ['motion 7', 'a border dispute', 'a relic exchange', 'betrayal, held until the right moment', 'grain, late by one era', 'the empty chair', 'nobody remembers'];
const COLORS = ['#cc8800', '#3aaa50', '#4a90d9', '#9a40cc'];
const saver: Saver = {
  name: 'Eryxian Civilizations', kind: 'game', fps: 12,
  start(s, env) {
    const w = s.cols, h = (s.rows - 2) * 2;
    let cells = new Uint8Array(w * h), next = new Uint8Array(w * h);
    const ruins = new Uint8Array(w * h);
    let empire = 411, age = 0, fallen = 0, cause = '';
    const history: number[] = [];
    const seed = () => {
      empire++; age = 0; history.length = 0;
      for (let i = 0; i < cells.length; i++) { if (cells[i]) ruins[i] = 1; cells[i] = 0; }
      for (let y = 2; y < h - 2; y++) for (let x = Math.floor(w * 0.2); x < w * 0.8; x++) if (env.rnd() < 0.32) cells[y * w + x] = 1;
    };
    seed();
    return (t) => {
      let pop = 0;
      if (!fallen) {
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          let n = 0;
          for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (i || j) n += cells[((y + j + h) % h) * w + ((x + i + w) % w)];
          const alive = cells[y * w + x] ? n === 2 || n === 3 : n === 3;
          next[y * w + x] = alive ? 1 : 0; if (alive) pop++;
        }
        [cells, next] = [next, cells]; age++;
        history.push(pop); if (history.length > 40) history.shift();
        const still = history.length === 40 && new Set(history.slice(-24)).size <= 2;
        if (pop === 0 || still || age > 320) { fallen = t + 3.2; cause = pick(CAUSES, env.rnd); }
      } else if (t > fallen) { fallen = 0; seed(); }
      const color = COLORS[empire % COLORS.length];
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x++) {
        const a = cells[y * w + x], b = cells[(y + 1) * w + x];
        if (a || b) s.put(x, 1 + y / 2, a && b ? '█' : a ? '▀' : '▄', fallen ? '#444' : color);
        else if (ruins[y * w + x] || ruins[(y + 1) * w + x]) s.put(x, 1 + y / 2, '·', '#3a3a44');
      }
      s.text(1, 0, `EMPIRE ${empire}`, color); s.text(13, 0, `age ${age}`, TONE.dim);
      s.right(0, `population ${fallen ? 0 : history[history.length - 1] ?? 0}`, TONE.dim);
      if (fallen) {
        const y = Math.floor(s.rows / 2) - 2, bw = Math.min(s.cols - 4, 44), bx = Math.floor((s.cols - bw) / 2);
        s.fill(bx, y, bw, 5, ' '); s.box(bx, y, bw, 5, TONE.err);
        s.center(y + 1, `EMPIRE ${empire} HAS FALLEN`, TONE.bright);
        s.center(y + 2, `cause: ${cause}`.slice(0, bw - 2), TONE.warn);
        s.center(y + 3, 'a new one rises on the ruins', TONE.dim);
      }
      s.center(s.rows - 1, 'every empire on Eryxia was built on a ruin', TONE.dim);
    };
  },
};
export default saver;
