// Share images. Link previews on Discord, Telegram, X, Facebook and messengers work most reliably
// with a 1200 x 630 JPG. The build makes one for every WebP picture in public/media/
// (see src/pages/share/[...path].jpg.ts) and Base.astro points the preview tags to it.
// Nothing to do by hand: add a picture with `npm run add-image` and its share version follows.
import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

export const SHARE_SIZE: [number, number] = [1200, 630];
const mediaDir = path.resolve('public/media');

// Every WebP in public/media except the small "-800" versions and the transparent character
// decorations in deco/, as paths like "posts/2/picture".
export function shareSources(): string[] {
  if (!existsSync(mediaDir)) return [];
  return (readdirSync(mediaDir, { recursive: true }) as string[])
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => f.endsWith('.webp') && !f.endsWith('-800.webp') && !f.startsWith('deco/'))
    .map((f) => f.slice(0, -'.webp'.length));
}
const known = new Set(shareSources());

// "/media/posts/2/picture.webp" -> "/share/posts/2/picture.jpg", or null when there is no share version.
export function shareImage(image: string): string | null {
  const m = image.match(/^\/media\/(.+)\.webp$/);
  return m && known.has(m[1]) ? `/share/${m[1]}.jpg` : null;
}
