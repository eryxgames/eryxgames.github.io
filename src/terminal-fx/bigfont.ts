// Big letters, 3 x 5 blocks each, for logos.
import type { Screen } from './screen';

const G: Record<string, string> = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
  F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
  K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '111101101101111',
  P: '110101110100100', Q: '111101101111001', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
  Z: '111001010100111', '/': '001001010100100', '-': '000000111000000', '.': '000000000000010', '!': '010010010000010',
  '?': '110001010000010', ' ': '000000000000000',
  0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001',
  5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111',
};

export const bigWidth = (text: string) => text.length * 4 - 1;

// mode 'full': 5 rows tall. mode 'half': 3 rows tall, using half blocks.
export function big(s: Screen, text: string, x: number, y: number, color: string, mode: 'full' | 'half' = 'half') {
  x = Math.floor(x); y = Math.floor(y);
  [...text.toUpperCase()].forEach((c, n) => {
    const g = G[c] ?? G['?'];
    const on = (cx: number, cy: number) => cy < 5 && g[cy * 3 + cx] === '1';
    for (let cx = 0; cx < 3; cx++) {
      if (mode === 'full') { for (let cy = 0; cy < 5; cy++) if (on(cx, cy)) s.put(x + n * 4 + cx, y + cy, '█', color); }
      else for (let r = 0; r < 3; r++) {
        const top = on(cx, r * 2), bottom = on(cx, r * 2 + 1);
        if (top || bottom) s.put(x + n * 4 + cx, y + r, top && bottom ? '█' : top ? '▀' : '▄', color);
      }
    }
  });
}

// A logo in the middle of a row: big letters when they fit, spaced letters when they do not.
export function logo(s: Screen, text: string, y: number, color: string) {
  const w = bigWidth(text);
  if (w <= s.cols - 2) big(s, text, (s.cols - w) / 2, y, color, 'half');
  else s.center(y + 1, [...text.toUpperCase()].join(' '), color);
}
