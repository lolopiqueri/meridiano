import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      lang: z.enum(['es', 'en']),
      slug: z.string(),
      /** Connects ES and EN translations of the same article for hreflang and language switching */
      translationKey: z.string(),
      category: z.enum(['travel', 'lifestyle', 'digital-culture']),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string(),
      authorBio: z.string(),
      readingTime: z.number().int().positive(),
      featured: z.boolean().default(false),
      editorsPick: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      coverCaption: z.string().optional(),
      tags: z.array(z.string()).default([]),
    }),
});

export const collections = { articles };
