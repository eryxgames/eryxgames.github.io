// A dive into the Mandelbrot set. Filed in the Archives of Ω as fragment Σ-12.
import { TONE } from '../screen';
import type { Saver } from '../types';
import { hsl } from '../util';

const CX = -0.743643887037151, CY = 0.13182590420533;
const saver: Saver = {
  name: 'Fragment Σ-12', kind: 'science', fps: 12,
  start(s) {
    return (t) => {
      const u = (t % 20) / 20, scale = 3.4 * Math.exp(-u * 9.5), max = 50 + Math.floor(u * 110);
      for (let y = 1; y < s.rows - 1; y++) for (let x = 0; x < s.cols; x++) {
        const cr = CX + ((x - s.cols / 2) / s.cols) * scale, ci = CY + ((y - s.rows / 2) / s.cols) * scale * 2;
        let zr = 0, zi = 0, n = 0;
        while (n < max && zr * zr + zi * zi < 4) { const q = zr * zr - zi * zi + cr; zi = 2 * zr * zi + ci; zr = q; n++; }
        if (n >= max) s.put(x, y, '▓', '#141a38');
        else if (n > 1) s.put(x, y, '.·:-=+*#%@'[n % 10], hsl(230 + n * 7, 80, 30 + (n % 10) * 4));
      }
      s.text(1, 0, 'ARCHIVES OF Ω', TONE.accent); s.right(0, 'fragment Σ-12', TONE.dim);
      s.text(1, s.rows - 1, `depth ×${(3.4 / scale).toFixed(0)}`, TONE.ok);
      s.right(s.rows - 1, 'the gate has no lock', TONE.dim);
    };
  },
};
export default saver;
