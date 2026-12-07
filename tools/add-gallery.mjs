// Add a picture to the gallery.
//
//   npm run add-gallery -- <image file> --title "Title" --topics cargo,ships-and-vehicles [--type render] [--note "Render, final version"] [--alt "Description"]
//
// Example:
//   npm run add-gallery -- "C:\Users\me\Pictures\gate.png" --title "Labyrinth gate" --topics labyrinths --type concept
//
// Writes public/media/gallery/<name>.webp (at most 1600 px wide) and <name>-800.webp,
// and adds the entry to src/data/gallery.ts. Topics are the ids listed in galleryTopics there.
// Types: concept, sketch, blueprint, render (AI-augmented), render3d (from a 3D model), screenshot. --tags works the same as --topics.
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const file = args[0] && !args[0].startsWith('--') ? args[0] : undefined;
const opt = {};
for (let i = file ? 1 : 0; i < args.length; i += 2) opt[args[i].replace(/^--/, '')] = args[i + 1];
const topics = (opt.topics ?? opt.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean);
const type = opt.type ?? 'concept';
const fail = (msg) => { console.error(msg); process.exit(1); };
if (!file || !opt.title || topics.length === 0) fail('Usage: npm run add-gallery -- <image file> --title "Title" --topics topic1,topic2 [--type concept|sketch|blueprint|render|render3d|screenshot] [--note "..."] [--alt "..."]');
if (!['concept', 'sketch', 'blueprint', 'render', 'render3d', 'screenshot'].includes(type)) fail(`Unknown type "${type}". Use concept, sketch, blueprint, render, render3d or screenshot.`);

const dataFile = path.join('src', 'data', 'gallery.ts');
const marker = '  // add-gallery puts new entries above this line';
let data = await readFile(dataFile, 'utf8');
if (!data.includes(marker)) fail(`The marker line is missing in ${dataFile}:\n${marker}`);
const known = [...data.split('export const galleryTopics')[1].split('export const galleryItems')[0].matchAll(/^\s{4}id: '([^']+)'/gm)].map((m) => m[1]);
const unknown = topics.filter((t) => !known.includes(t));
if (unknown.length) fail(`Unknown topic: ${unknown.join(', ')}.\nKnown topics: ${known.join(', ')}.\nTo make a new topic, add it to galleryTopics in ${dataFile} first.`);

const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let id = slug(opt.id ?? `${opt.title}-${type}`);
for (let n = 2; data.includes(`id: '${id}'`); n++) id = `${slug(opt.id ?? `${opt.title}-${type}`)}-${n}`;

const outDir = path.join('public', 'media', 'gallery');
await mkdir(outDir, { recursive: true });
const big = await sharp(file).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(outDir, `${id}.webp`));
await sharp(file).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(outDir, `${id}-800.webp`));

const q = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const parts = [`id: ${q(id)}`, `title: ${q(opt.title)}`];
if (opt.note) parts.push(`note: ${q(opt.note)}`);
if (opt.alt) parts.push(`alt: ${q(opt.alt)}`);
parts.push(`type: ${q(type)}`, `topics: [${topics.map(q).join(', ')}]`, `src: '/media/gallery/${id}.webp'`, `thumb: '/media/gallery/${id}-800.webp'`, `width: ${big.width}, height: ${big.height}`);
data = data.replace(marker, `  { ${parts.join(', ')} },\n${marker}`);
await writeFile(dataFile, data);

console.log(`
Added "${opt.title}" to the gallery (${big.width} x ${big.height}, ${Math.round(big.size / 1024)} KB).
It will show on: /development-and-worldbuilding-gallery.html${topics.map((t) => ` and /gallery/${t}/`).join('')}
To change the text or the order later, edit ${dataFile}.
`);
