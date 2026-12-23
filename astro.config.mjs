// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://megadocs.visott.com',
  // Omit the archive redirect and Khmer UI variants of English-only articles.
  integrations: [sitemap({
    filter: (page) => !page.endsWith('/archive/') && !/^\/km\/(ap|sat|blogs)\/[^/]+\//.test(new URL(page).pathname),
  })],
});
