import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per page per language:
//   src/content/pages/<lang>/<page>.md
// The same <page> filename in each language folder = the same page, translated.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number().default(100), // position in the navigation menu
    navLabel: z.string().optional(), // shorter label for the menu
    draft: z.boolean().default(false),
    // Set to true once a family member has checked a translation against the Arabic.
    reviewed: z.boolean().default(true),
  }),
});

export const collections = { pages };
