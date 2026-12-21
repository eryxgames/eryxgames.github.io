// What every lore advert has in common: the corner tag, the logo, the slogans typed out one
// after another, and the small print scrolling along the bottom. The words come from
// src/data/terminal-fx.ts; an advert's own file only draws the moving picture behind them.
import { type Screen, TONE } from './screen';
import type { AdCopy } from './types';
import { logo } from './bigfont';
import { wrap } from './util';

export function adChrome(s: Screen, t: number, ad: AdCopy, o: { color?: string; logo?: boolean; logoY?: number } = {}) {
  const color = o.color ?? ad.color ?? TONE.accent;
  s.text(1, 0, '▌AD▐', color);
  s.text(6, 0, ad.company.toUpperCase(), TONE.dim);
  s.right(0, 'SPONSORED', TONE.rule);
  if (o.logo !== false) logo(s, ad.logo ?? ad.company, o.logoY ?? 2, color);

  // Slogans: type in, hold, wipe out.
  const per = 5.4;
  const i = Math.floor(t / per) % ad.slogans.length;
  const lt = t % per;
  const full = ad.slogans[i];
  const n = lt < per - 0.5 ? Math.floor(lt * 32) : Math.max(0, full.length - Math.floor((lt - (per - 0.5)) * full.length * 2.2));
  const lines = wrap(full, s.cols - 6);
  const y0 = s.rows - 5;
  s.fill(0, y0, s.cols, 3, ' ');
  let left = n;
  lines.slice(0, 2).forEach((line, j) => {
    const shown = line.slice(0, Math.max(0, left));
    const x = Math.floor((s.cols - line.length) / 2);
    const end = s.text(x, y0 + j, shown, TONE.bright);
    if (left >= 0 && left <= line.length && lt < per - 0.5 && Math.floor(t * 3) % 2 === 0) s.put(end, y0 + j, '▋', color);
    left -= line.length + 1;
  });

  s.text(0, s.rows - 2, '─'.repeat(s.cols), TONE.rule);
  const fine = [...(ad.fine + '   ·   ')];
  const off = Math.floor(t * 7);
  for (let x = 0; x < s.cols; x++) s.put(x, s.rows - 1, fine[(x + off) % fine.length], '#4a4a55');
}
