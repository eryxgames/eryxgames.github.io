import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { games } from './data/games';

// New articles: one Markdown file per article in src/content/posts/.
// The file name is the address: my-article.md is published at /my-article.html.
// Files whose name starts with "_" are drafts and are not published.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    // Date of the last real revision, for example 2026-12-20. Shows an Updated sticker for 30 days.
    updated: z.union([z.string(), z.date()]).optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // A tall picture shown beside the title and intro instead of the wide picture under the title.
    // The wide `image` is still used on cards and in link previews.
    imageSide: z.string().optional(),
    imageSideAlt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    section: z.enum(['tcg', 'ttrpg', 'universe', 'devlog']).default('devlog'),
    // Devlog tab: 'news' for players (releases, events), 'notes' for developers (how it is made).
    stream: z.enum(['news', 'notes']).optional(),
    // true marks an article as archived: it stays online with an Archived label and a note on top.
    archived: z.boolean().default(false),
  }),
});

// Star map locations: one Markdown file per place in src/content/locations/.
// The file name is the id and the address: gordian.md is shown at /universe/star-map/gordian/.
// See docs/STARMAP.md for every field and how to add a place.
const gameIds = games.map((g) => g.id) as [string, ...string[]];
const locations = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/locations' }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(['home', 'faction', 'landmark', 'extreme', 'dark', 'cargo']),
    status: z.enum(['canon', 'proposed', 'candidate', 'portal', 'not-canon']),
    games: z.array(z.enum(gameIds)).default([]),
    cargo: z.string().optional(),
    portal: z.boolean().default(false),
    hazard: z.enum(['none', 'flare', 'radiation', 'blackhole', 'supernova', 'debris', 'cold', 'dust', 'remnant', 'unknown']).default('none'),
    stage: z.enum(['nursery', 'young', 'mature', 'ancient', 'dying', 'failed', 'remnant']),
    real: z.object({
      name: z.string(),
      constellation: z.string(),
      // J2000 coordinates in degrees. Leave out for the Sun.
      ra: z.number().min(0).max(360).optional(),
      dec: z.number().min(-90).max(90).optional(),
      distance_ly: z.number().min(0),
      spectral: z.string(),
      temperature_k: z.number().optional(),
      size_deg: z.number().optional(),
      see: z.string().optional(),
      notes: z.string().optional(),
    }),
    lore: z.object({
      summary: z.string(),
      faction: z.string().optional(),
      note: z.string().optional(),
    }),
    differs: z.string().optional(),
  }),
});

export const collections = { posts, locations };
