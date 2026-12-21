// Visit Eryxia: the planet turns under its three suns.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { adChrome } from '../ad';
import { fbm, hash2, shade } from '../util';

const saver: Saver = {
  name: 'Visit Eryxia', kind: 'ad',
  start(s, env) {
    const R = Math.min(5.5, (s.rows - 11) / 2), cx = Math.floor(s.cols * 0.3), cy = 6 + R;
    const L = [-0.62, -0.38, 0.69];
    return (t) => {
      for (let y = 5; y < s.rows - 5; y++) for (let x = 0; x < s.cols; x++) if (hash2(x, y) > 0.965) s.put(x, y, '·', TONE.rule);
      const a = t * 0.35, ca = Math.cos(a), sa = Math.sin(a);
      for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++) for (let x = Math.floor(cx - 2 * R - 2); x <= cx + 2 * R + 2; x++) {
        const dx = (x - cx) / (2 * R), dy = (y - cy) / R, r2 = dx * dx + dy * dy;
        if (r2 > 1.18) continue;
        if (r2 > 1) { s.put(x, y, '·', '#1f4f7a'); continue; }
        const dz = Math.sqrt(1 - r2);
        const lum = Math.max(0, dx * L[0] + dy * L[1] + dz * L[2]) * 0.95 + 0.05;
        const wx = dx * ca + dz * sa, wz = dz * ca - dx * sa;
        const land = fbm(wx * 2.1 + dy * 1.3 + 7, wz * 2.1 - dy * 0.9 + 3, 3) > 0.5;
        if (land) s.put(x, y, shade(lum, '.:;=+x#%@'), lum > 0.3 ? '#3fbf5c' : '#1d5a2c');
        else s.put(x, y, shade(lum, ' .·-~≈≈'), lum > 0.3 ? '#3b8fd8' : '#1c446c');
      }
      // the suns
      const sx = s.cols * 0.74, sy = cy - 1, o = t * 0.5;
      const suns: Array<[string, string, string, number, number]> = [
        ['◉', 'ATHE', '#ffd866', Math.cos(o) * 7, Math.sin(o) * 2.4],
        ['●', 'NYX', '#b58cff', Math.cos(o + 2.2) * 5, Math.sin(o + 2.2) * 3.2],
        ['•', 'KHAO', '#ff7a6a', Math.cos(o * 1.7 + 4) * 9, Math.sin(o * 1.7 + 4) * 1.6],
      ];
      for (const [g, name, color, ox, oy] of suns) {
        const x = Math.round(sx + ox), y = Math.round(sy + oy);
        if (g === '◉' && Math.floor(t * 3) % 2) { s.put(x - 1, y, '─', color); s.put(x + 1, y, '─', color); s.put(x, y - 1, '│', color); s.put(x, y + 1, '│', color); }
        s.put(x, y, g, color); s.text(x + 2, y, name, TONE.dim);
      }
      adChrome(s, t, env.ad!, { color: '#ffd866' });
    };
  },
};
export default saver;
