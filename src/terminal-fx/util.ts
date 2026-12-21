// Small helpers for the screensavers.
export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const pick = <T>(arr: T[], r: () => number = Math.random): T => arr[Math.floor(r() * arr.length)];
export const hsl = (h: number, s = 100, l = 62) => `hsl(${((h % 360) + 360) % 360 | 0} ${s}% ${l}%)`;

// A random number generator that repeats for the same seed.
export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(x: number, y: number) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// Smooth noise, 0 to 1.
export function noise2(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), u), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u), v);
}
export function fbm(x: number, y: number, oct = 3) {
  let v = 0, amp = 0.5, sum = 0;
  for (let i = 0; i < oct; i++) { v += noise2(x, y) * amp; sum += amp; x *= 2.03; y *= 2.03; amp *= 0.5; }
  return v / sum;
}

export const RAMP = ' .:-=+*#%@';
export const BLOCKS = ' ░▒▓█';
export const shade = (v: number, ramp = RAMP) => ramp[clamp(Math.floor(v * ramp.length), 0, ramp.length - 1)];

export function wrap(text: string, width: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > width) { out.push(line); line = word; }
    else line = line ? line + ' ' + word : word;
  }
  if (line) out.push(line);
  return out;
}
