// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.menif.com',
  i18n: {
    // Arabic is the original source text; French and English are translations.
    locales: ['fr', 'en', 'ar'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
