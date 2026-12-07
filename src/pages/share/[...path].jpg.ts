// Writes /share/<folder>/<name>.jpg, a 1200 x 630 JPG of every WebP picture in public/media/,
// for link previews. The picture is cropped from the centre to fit.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import path from 'node:path';
import { shareSources, SHARE_SIZE } from '../../data/share';

export const getStaticPaths = () => shareSources().map((p) => ({ params: { path: p } }));

export const GET: APIRoute = async ({ params }) => {
  const file = path.resolve('public/media', `${params.path}.webp`);
  const jpg = await sharp(file)
    .resize({ width: SHARE_SIZE[0], height: SHARE_SIZE[1], fit: 'cover', position: 'centre' })
    .flatten({ background: '#07090f' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg' } });
};
