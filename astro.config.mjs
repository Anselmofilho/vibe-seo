// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';

// https://astro.build/config
// Site URL is configured in src/config/site.config.ts — update it there.
export default defineConfig({
  integrations: [tailwind(), sitemap()],
  site: 'https://example.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  },
  markdown: {
    rehypePlugins: [rehypeSlug]
  },
  vite: {
    ssr: {
      noExternal: ['lucide-astro']
    }
  }
});
