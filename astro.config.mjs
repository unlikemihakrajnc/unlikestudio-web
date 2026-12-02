// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URLs are indexed by Google and must not change: /about, /project, /projekti/cubo-golf (no trailing slash).
export default defineConfig({
  site: 'https://www.unlikestudios.io',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
