// A sponsored message: the company's logo in big letters, its slogans typed out one by one,
// fine print scrolling at the bottom, and one of the other screensavers playing as the scene.
// The company is a `sponsors` entry in src/data/terminal-fx.ts; the engine hands over its scene.
import type { SceneSaver as Saver, Scene } from '../types';
import type { Sponsor as Ad } from '../types';
import { Grid, Dots, Pixels, wrap, mix } from '../grid';
import { big, bigWidth } from '../pixfont';

const BG = '#04060e';

const saver: Saver = {
  id: 'sponsored',
  name: 'Sponsored message',
  about: 'a word from the companies',
  fps: 20,
  create({ g, pix, rand, opts }) {
    const ad = opts as Ad;
    const sceneSaver = opts.sceneSaver as Saver | undefined; // loaded by core.ts from the company's `scene`
    const top = 6, bottom = 4;
    const sub = new Grid(g.cols, Math.max(3, g.rows - top - bottom), g.base);
    const scene: Scene = { g: sub, dots: new Dots(sub), pix: new Pixels(sub), rand, opts: ad.with ?? {} };
    const drawScene = sceneSaver ? sceneSaver.create(scene) : () => {};
    const logoW = bigWidth(ad.logo);
    const SLOGAN = 5.5; // seconds per slogan
    return (t, dt) => {
      // the scene, in the middle band
      sub.clear(); scene.dots.clear(); scene.pix.clear();
      drawScene(t, dt);
      for (let y = 0; y < sub.rows; y++) for (let x = 0; x < sub.cols; x++) {
        const i = y * sub.cols + x;
        g.set(x, y + top, sub.ch[i], mix(BG, sub.fg[i], 0.75), sub.bg[i]);
      }
      // the logo
      g.blank(0, 0, g.cols, top, BG);
      if (logoW <= g.cols - 2) {
        const x = Math.floor((g.cols - logoW) / 2);
        const shine = (t * 12) % (logoW + 30);
        big(pix, x, 1, ad.logo, (i) => (Math.abs(i - shine) < 2 ? '#ffffff' : mix(ad.colours[0], ad.colours[1], i / Math.max(1, logoW))));
        pix.flush();
      } else g.center(1, ad.logo.split('').join(' '), ad.colours[0]);
      const name = ad.name.length > g.cols - 2 ? ad.name.split(' · ')[0] : ad.name;
      g.center(4, name, mix(ad.colours[1], '#888888', 0.4));
      g.text(g.cols - 10, 0, 'SPONSORED', '#334');
      // the slogan, typed
      const k = Math.floor(t / SLOGAN);
      const s = ad.slogans[k % ad.slogans.length];
      const shown = s.slice(0, Math.floor((t - k * SLOGAN) * 32));
      const lines = wrap(shown, g.cols - 4).slice(0, 2);
      g.blank(0, g.rows - bottom, g.cols, bottom, BG);
      lines.forEach((l, j) => {
        const x = g.center(g.rows - bottom + 1 + j, l, '#ffffff');
        if (j === lines.length - 1 && shown.length < s.length) g.set(x + l.length, g.rows - bottom + 1 + j, '▋', ad.colours[0]);
      });
      // the fine print
      const fine = ad.fine + '      ';
      const off = Math.floor(t * 7) % fine.length;
      g.text(0, g.rows - 1, (fine + fine).slice(off, off + g.cols), '#445');
    };
  },
};
export default saver;
