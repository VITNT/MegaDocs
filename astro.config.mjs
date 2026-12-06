// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://megadocs.visott.com',
  // /archive/ only redirects to /exam-notes/, so keep it out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/archive/') })],
});
