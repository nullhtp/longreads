## 1. Схема: поля темы

- [x] 1.1 В `src/content.config.ts` добавить в zod-схему коллекции `articles` необязательные поля `topic` (string), `variantLabel` (string), `variantOrder` (number), `topicTitle` (string) с краткими комментариями на русском.
- [x] 1.2 Добавить `superRefine`: если задан `topic`, то `variantLabel` обязателен и непуст — с понятным сообщением об ошибке на русском.
- [x] 1.3 Убедиться, что существующие статьи без новых полей остаются валидными (`npm run astro check`).

## 2. Хелперы группировки по теме

- [x] 2.1 В `src/utils.ts` добавить `groupByTopic(articles)` → `Map<topic, Article[]>`; внутри каждой темы сортировка по `variantOrder ?? +∞`, затем `pubDate` ↑, затем `id` (детерминированно).
- [x] 2.2 Добавить `variantsOf(articles, article)` → отсортированный список версий темы статьи (включая её саму) либо `[]`, если темы нет или версия в теме одна.
- [x] 2.3 Добавить `primaryVariants(articles)` → по одной главной (первой по порядку) версии на тему плюс все статьи без `topic`.
- [x] 2.4 Типизировать функции через `CollectionEntry<'articles'>` и снабдить краткими комментариями на русском.

## 3. Переключатель версий на странице статьи

- [x] 3.1 Создать `src/components/VariantSwitcher.astro` (пропсы `variants`, `currentId`): `<nav aria-label="Версии статьи">` с подписью `topicTitle` (если задан); текущая версия — `aria-current="page"` и не ссылка, остальные — ссылки через `articleHref(id)`. При `variants.length < 2` не рендерить ничего.
- [x] 3.2 Стилизовать переключатель как сегментную панель на CSS-переменных темы (`--accent`, `--accent-fg`, `--fg`, `--muted`, `--rule`, `--bg-elev`); адаптивно, с переносом на узких экранах; читаемо в тёмной теме.
- [x] 3.3 В `src/pages/articles/[...id].astro` в `getStaticPaths` посчитать `variantsOf(...)` для каждой статьи и передать `variants` пропсом.
- [x] 3.4 В `src/layouts/ArticleLayout.astro` принять проп `variants` и отрисовать `<VariantSwitcher variants={variants} currentId={article.id} />` под заголовочным блоком (`title`/`dek`/`byline`/теги), до сетки с текстом.

## 4. Списки: одна карточка на тему

- [x] 4.1 В `src/pages/index.astro` прогнать статьи через `primaryVariants(...)` до сортировки и рендера карточек (и до сбора тегов).
- [x] 4.2 В `src/pages/tags/[tag].astro` показывать главные версии тем: применить `primaryVariants(...)` к статьям, прежде чем фильтровать по тегу.
- [x] 4.3 В `src/pages/tags/index.astro` считать счётчики тегов по `primaryVariants(...)`, чтобы они согласовались со списками.
- [x] 4.4 (Опционально) В `src/components/ArticleCard.astro` показать подсказку «+N версий» для главной версии темы.

## 5. Демо-контент: тема «Маятник» (по docs/writing-guide.md)

- [x] 5.1 В `src/content/articles/kak-kachaetsya-mayatnik/index.mdx` добавить во frontmatter `topic: mayatnik`, `variantLabel: 'С интерактивом'`, `variantOrder`, `topicTitle` (URL статьи не меняется).
- [x] 5.2 Написать новую короткую версию `src/content/articles/mayatnik-korotko/index.mdx` (тот же `topic: mayatnik`, `variantLabel: 'Кратко'`, свой `variantOrder`) — прозу по `docs/writing-guide.md` (одна главная мысль, крючок, факты переиспользовать из основной статьи, ничего не выдумывать).
- [x] 5.3 Прогнать новую версию по чек-листу из `docs/writing-guide.md` (замысел, структура и язык, наглядность, честность, техконтракт).

## 6. Проверка

- [x] 6.1 `npm run astro check` — типы и схема контента проходят (в т.ч. ошибка валидации при `topic` без `variantLabel`).
- [x] 6.2 `npm run build` — сборка и индекс поиска собираются без ошибок.
- [x] 6.3 `npm run preview` — глазами: на статье темы виден переключатель и переход к другой версии работает; на главной и странице тега тема — одна карточка; статья без темы (`chto-takoe-longrid`) — без переключателя; тёмная тема читаема.
