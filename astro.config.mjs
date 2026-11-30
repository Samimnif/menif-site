// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set by the GitHub Pages workflow from the repo's Pages settings, so they follow
  // a custom domain automatically. Locally the site is served at the root.
  site: process.env.SITE_URL || 'https://www.menif.com',
  base: process.env.BASE_PATH || '/',
  i18n: {
    // Arabic is the original source text; French and English are translations.
    locales: ['fr', 'en', 'ar'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
