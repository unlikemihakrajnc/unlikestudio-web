// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URLs stay exactly as on Webflow: /about, /project, /projekti/cubo-golf (no trailing slash).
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
