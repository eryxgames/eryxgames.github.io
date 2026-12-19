import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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

export const collections = { posts };
