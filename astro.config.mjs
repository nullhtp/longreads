// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import pagefind from 'astro-pagefind';
import { remarkReadingTime } from './src/plugins/remark-reading-time.mjs';

// https://astro.build/config
export default defineConfig({
  // Адрес GitHub Pages для аккаунта nullhtp + базовый путь project-сайта.
  site: 'https://nullhtp.github.io',
  base: '/longreads',
  integrations: [
    mdx(),
    // Индексирует собранный HTML после `astro build` (full-text поиск).
    pagefind(),
  ],
  markdown: {
    // Кладёт minutesRead во frontmatter каждой статьи.
    remarkPlugins: [remarkReadingTime],
  },
});
