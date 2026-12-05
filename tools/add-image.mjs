// Prepare an image for the site.
//
//   npm run add-image -- <image file> [folder under public/media]
//
// Example:  npm run add-image -- "C:\Users\me\Pictures\moon base.png" posts/21
//
// Writes two WebP files into public/media/<folder>/ (default: posts/misc):
//   <name>.webp      at most 1600 px wide
//   <name>-800.webp  at most 800 px wide (used on cards and small screens)
// and prints the lines to paste into an article.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const [file, folder = 'posts/misc'] = process.argv.slice(2);
if (!file) {
  console.error('Usage: npm run add-image -- <image file> [folder under public/media]');
  process.exit(1);
}
const name = path
  .basename(file, path.extname(file))
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const outDir = path.join('public', 'media', folder);
await mkdir(outDir, { recursive: true });

const big = await sharp(file).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(outDir, `${name}.webp`));
await sharp(file).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(outDir, `${name}-800.webp`));

const url = `/media/${folder.replace(/\\/g, '/')}/${name}.webp`;
console.log(`
Saved ${url} (${big.width} x ${big.height}, ${Math.round(big.size / 1024)} KB) and its -800 version.

As the main picture of an article (front matter):
  image: ${url}
  imageAlt: Describe the picture

Inside a Markdown article:
  ![Describe the picture](${url})

Inside an HTML article:
  <img src="${url}" srcset="${url.replace('.webp', '-800.webp')} 800w, ${url} ${big.width}w" sizes="(max-width: 860px) 100vw, 820px" width="${big.width}" height="${big.height}" alt="Describe the picture" loading="lazy">
`);
