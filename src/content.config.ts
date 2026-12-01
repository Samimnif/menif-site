import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per page per language:
//   src/content/pages/<lang>/<page>.md
// The same <page> filename in each language folder = the same page, translated.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number().default(100), // position in the navigation menu
    navLabel: z.string().optional(), // shorter label for the menu
    draft: z.boolean().default(false),
    // Set to true once a family member has checked a translation against the Arabic.
    reviewed: z.boolean().default(true),
    // Language the page was translated from (shown in the 'not yet reviewed' notice).
    translatedFrom: z.enum(['ar', 'fr']).default('ar'),
    // Menu group this page appears under; leave out to show it directly in the top menu.
    section: z.enum(['history', 'family', 'name']).optional(),
    // false = page is reachable by links but not listed in the top menu (e.g. sub-pages).
    nav: z.boolean().default(true),
    // true = show the photo gallery (src/data/photos.ts) after the page text.
    gallery: z.boolean().default(false),
    // true = show the list of first names (src/data/prenoms.json) after the page text.
    names: z.boolean().default(false),
    // Images shown after the page text. Paths are relative to the .md file,
    // e.g. ../../../assets/photos/33.jpg. "covers" = small grid, "full" = full width.
    figures: z
      .array(z.object({ src: image(), caption: z.string(), alt: z.string().optional() }))
      .default([]),
    figureLayout: z.enum(['covers', 'full']).default('full'),
  }),
});

export const collections = { pages };
