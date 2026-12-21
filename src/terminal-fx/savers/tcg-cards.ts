// Eryxian TCG: a card drifts around the screen and changes on every bounce.
// It counts corner hits. There are never many.
import { TONE } from '../screen';
import type { Saver } from '../types';

const CARDS = [
  { n: 'SCOUT DRONE', f: 'HUMAN', c: '#cc8800', cost: '1', atk: '1', hp: '2', art: '  ─=<o>=─  ' },
  { n: 'FIELD MEDIC', f: 'HUMAN', c: '#cc8800', cost: '2', atk: '0', hp: '3', art: '   ╺╋╸ o   ' },
  { n: 'WALKER', f: 'COLLECTIVE', c: '#4a90d9', cost: '5', atk: '5', hp: '6', art: '   ▟██▙    ' },
  { n: 'LARVA', f: 'GASTROPOID', c: '#cc2020', cost: '0', atk: '?', hp: '?', art: '  ~~@_/"   ' },
  { n: 'HEIR', f: 'ERYXIAN', c: '#3aaa50', cost: '3', atk: '2', hp: '4', art: '    /▲\\    ' },
  { n: 'SEALED RUIN', f: 'ANCIENT', c: '#9a40cc', cost: '9', atk: '-', hp: '∞', art: '  ▓▒░ ░▒▓  ' },
];
const W = 15, H = 7;
const saver: Saver = {
  name: 'Eryxian TCG', kind: 'game',
  start(s, env) {
    let x = env.rnd() * (s.cols - W), y = 1 + env.rnd() * (s.rows - H - 2), vx = 9, vy = 3.3, card = 0, corners = 0, flash = 0;
    const trail: Array<[number, number]> = [];
    let trailAt = 0;
    return (t, dt) => {
      x += vx * dt; y += vy * dt;
      const maxX = s.cols - W, maxY = s.rows - H - 1;
      let hits = 0;
      if (x < 0 || x > maxX) { vx = -vx; x = x < 0 ? 0 : maxX; hits++; }
      if (y < 1 || y > maxY) { vy = -vy; y = y < 1 ? 1 : maxY; hits++; }
      if (hits) card = (card + 1) % CARDS.length;
      if (hits === 2) { corners++; flash = 1.2; }
      flash -= dt;
      if (t > trailAt) { trailAt = t + 0.16; trail.push([Math.floor(x), Math.floor(y)]); if (trail.length > 3) trail.shift(); }
      trail.forEach(([tx, ty], i) => s.box(tx, ty, W, H, i ? '#262a33' : '#181b22'));
      const c = CARDS[card], cx = Math.floor(x), cy = Math.floor(y);
      s.fill(cx, cy, W, H, ' ');
      s.box(cx, cy, W, H, c.c);
      s.text(cx + 2, cy + 1, c.cost, TONE.bright); s.text(cx + W - 2 - c.f.length, cy + 1, c.f, c.c);
      s.text(cx + 2, cy + 2, c.art, TONE.text);
      s.text(cx + 1, cy + 3, '─'.repeat(W - 2), TONE.rule);
      s.text(cx + 1 + Math.floor((W - 2 - c.n.length) / 2), cy + 4, c.n, TONE.bright);
      s.text(cx + 2, cy + 5, `ATK ${c.atk}`, TONE.err); s.text(cx + W - 6, cy + 5, `HP ${c.hp}`, TONE.ok);
      s.text(1, 0, 'ERYXIAN TCG', TONE.accent);
      s.right(0, `corner hits: ${corners}`, flash > 0 ? TONE.bright : TONE.dim);
      if (flash > 0) s.center(s.rows - 1, '!!!  A CORNER  !!!', Math.floor(t * 8) % 2 ? TONE.warn : TONE.bright);
      else s.center(s.rows - 1, 'three factions, one planet, thirty cards', TONE.dim);
    };
  },
};
export default saver;
