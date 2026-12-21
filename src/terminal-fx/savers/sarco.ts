// Sarco: a stasis pod, a very slow pulse, and an account that grows while you sleep.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { big, bigWidth } from '../bigfont';
import { hash2 } from '../util';

const POD = [
  '  ╭────────────────────────────╮    ',
  '╭─┤                            ├──╮ ',
  '│ │    (-_-)▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▃▂  │▒▒│ ',
  '╰─┤                            ├──╯ ',
  '  ╰────────────────────────────╯    ',
];
const saver: Saver = {
  name: 'Sarco', kind: 'ad',
  start(s, env) {
    const px = Math.floor((s.cols - 36) / 2), py = Math.floor(s.rows / 2) - 3;
    const neon = '#ff4fd8';
    return (t) => {
      // neon sign with one faulty letter
      const lx = Math.floor((s.cols - bigWidth('SARCO')) / 2);
      [...'SARCO'].forEach((c, i) => {
        const off = i === 3 && hash2(Math.floor(t * 9), 7) < 0.3;
        big(s, c, lx + i * 4, 2, off ? '#4a1840' : neon, 'half');
      });
      s.sprite(px, py, POD, '#7fd0ff');
      s.put(px + 1, py + 2, '◉', Math.floor(t) % 2 ? TONE.ok : '#064');
      for (let j = 1; j <= 3; j++) for (let i = 4; i < 30; i++) { // frost on the glass
        const h = hash2(i * 7 + Math.floor(t * 2.5 + hash2(i, j) * 9), j * 13);
        if (h > 0.94 && s.get(px + i, py + j) === ' ') s.put(px + i, py + j, h > 0.98 ? '*' : '·', '#bfe9ff');
      }
      const z = (t * 0.8) % 3;
      s.put(px + 13 + z * 2, py + 1, z < 1 ? 'z' : z < 2 ? 'Z' : 'z', TONE.dim);
      // vitals: one beat every six seconds
      const beat = (t % 6) / 6, bx = px + 2 + Math.floor(beat * 28);
      s.text(px + 2, py + 5, '─'.repeat(30), '#1d4a3a');
      if (beat < 0.9) s.text(bx, py + 5, '╱╲', TONE.ok);
      s.text(px + 33, py + 5, '10bpm', TONE.ok); s.text(px - 1, py + 5, '♥', beat < 0.08 ? TONE.err : '#522');
      s.text(px, py + 6, `WAKE IN ${(300 - t / 3155.76).toFixed(6)} y`, TONE.dim);
      s.right(py + 6, `ACCOUNT ${Math.floor(12880421 + t * 913.7).toLocaleString('en-US')} cr ▲`, TONE.ok);
      adChrome(s, t, env.ad!, { color: neon, logo: false });
    };
  },
};
export default saver;
