import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Коллекция статей. Каждая статья — папка в src/content/articles/<slug>/
// с index.mdx и колокированными ассетами (cover.jpg, картинки).
// id записи = имя папки (а не slug — это поменялось в Content Layer API).
const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      // image() резолвит путь относительно .mdx → Astro оптимизирует ассет.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // draft: true исключает статью из прод-сборки.
      draft: z.boolean().default(false),
    }),
});

export const collections = { articles };
