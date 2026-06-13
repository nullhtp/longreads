import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Коллекция статей. Каждая статья — папка в src/content/articles/<slug>/
// с index.mdx и колокированными ассетами (cover.jpg, картинки).
// id записи = имя папки (а не slug — это поменялось в Content Layer API).
const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: ({ image }) =>
    z
      .object({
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

        // --- Темы и версии -------------------------------------------------
        // Статьи с одинаковым topic — версии одной темы: раскрывают её под
        // разным углом или с разной глубиной и переключаются прямо на странице
        // статьи.
        // topic — slug темы (общий у всех её версий).
        topic: z.string().optional(),
        // variantLabel — короткая подпись версии (её угол/глубина): «Кратко»,
        // «С математикой». Обязателен, если задан topic (см. superRefine ниже).
        variantLabel: z.string().optional(),
        // variantOrder — порядок версий внутри темы: меньше = раньше; первая по
        // порядку считается главной (она и попадает в списки). Без него версия
        // встаёт в конец.
        variantOrder: z.number().optional(),
        // topicTitle — необязательный заголовок темы для подписи над
        // переключателем версий.
        topicTitle: z.string().optional(),
      })
      .superRefine((data, ctx) => {
        // У статьи с темой должна быть подпись версии — иначе в переключателе
        // версий её не на что повесить.
        if (data.topic && !data.variantLabel?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['variantLabel'],
            message:
              'Задан topic — нужен непустой variantLabel (подпись версии в переключателе).',
          });
        }
      }),
});

export const collections = { articles };
