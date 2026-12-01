// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeCodeBlockCopyButton from './src/utils/rehype-code-block-copy-button.js';

export default defineConfig({
  site: 'https://jura12.ru', // replace with your site URL
  integrations: [
    sitemap()
  ],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeCodeBlockCopyButton] }),
  },
});
