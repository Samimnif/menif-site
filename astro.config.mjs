// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.menif.com',
  i18n: {
    // To add Arabic later: add 'ar' here and in src/i18n/ui.ts (RTL is handled in the layout).
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
