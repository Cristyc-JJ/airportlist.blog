import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://airportlist.blog',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/search/') && !page.includes('/404') && !page.includes('/go/'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-12-14'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
