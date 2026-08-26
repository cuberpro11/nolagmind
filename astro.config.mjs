// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://nolagmind.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Release artifacts and binaries are not pages.
      filter: (page) =>
        !page.includes('/noteapp/') &&
        !page.includes('/downloads/') &&
        !page.includes('/docs/search.json'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
