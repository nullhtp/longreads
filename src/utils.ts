import type { CollectionEntry } from 'astro:content';

type Article = CollectionEntry<'articles'>;

// Базовый путь сайта (на GitHub Pages — "/longreads/").
const BASE = import.meta.env.BASE_URL;

/**
 * Префиксует путь базовым путём сайта. Использовать для ВСЕХ рукописных
 * ссылок/ассетов, иначе на GitHub Pages под /longreads/ они дадут 404.
 *   withBase('articles/foo/') → '/longreads/articles/foo/'
 */
export function withBase(path: string): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

/** URL статьи по её id (= имени папки). */
export function articleHref(id: string): string {
  return withBase(`articles/${id}/`);
}

/** URL страницы тега. */
export function tagHref(tag: string): string {
  return withBase(`tags/${encodeURIComponent(tag)}/`);
}

/** Человекочитаемая дата на русском. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/** ISO-дата для атрибута <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

// --- Темы и версии ----------------------------------------------------------
// Статьи с общим полем topic — версии одной темы. Хелперы ниже считаются на
// сборке поверх уже загруженной (и отфильтрованной по draft) коллекции статей.

/**
 * Порядок версий внутри темы: по возрастанию variantOrder (без него — в конец),
 * затем по возрастанию pubDate, затем по id. Полностью детерминирован — порядок
 * не «плавает» между сборками.
 */
function compareVariants(a: Article, b: Article): number {
  const oa = a.data.variantOrder ?? Number.POSITIVE_INFINITY;
  const ob = b.data.variantOrder ?? Number.POSITIVE_INFINITY;
  if (oa !== ob) return oa - ob;
  const diff = a.data.pubDate.getTime() - b.data.pubDate.getTime();
  if (diff !== 0) return diff;
  return a.id.localeCompare(b.id);
}

/**
 * Группирует статьи по теме (topic). Статьи без topic в Map не попадают; внутри
 * каждой темы версии отсортированы по compareVariants (первая = главная).
 */
export function groupByTopic(articles: Article[]): Map<string, Article[]> {
  const groups = new Map<string, Article[]>();
  for (const article of articles) {
    const topic = article.data.topic;
    if (!topic) continue;
    const list = groups.get(topic);
    if (list) list.push(article);
    else groups.set(topic, [article]);
  }
  for (const list of groups.values()) list.sort(compareVariants);
  return groups;
}

/**
 * Версии темы для конкретной статьи (включая её саму), в порядке темы. Пустой
 * массив, если у статьи нет topic или в теме всего одна версия — тогда
 * переключатель показывать не нужно.
 */
export function variantsOf(articles: Article[], article: Article): Article[] {
  const topic = article.data.topic;
  if (!topic) return [];
  const list = groupByTopic(articles).get(topic) ?? [];
  return list.length > 1 ? list : [];
}

/**
 * По одной (главной) версии на тему плюс все статьи без topic — для списков,
 * чтобы тема давала одну карточку, а не несколько почти одинаковых. Главная
 * версия — первая по порядку темы. Сохраняет исходный порядок входного массива.
 */
export function primaryVariants(articles: Article[]): Article[] {
  const groups = groupByTopic(articles);
  const result: Article[] = [];
  for (const article of articles) {
    const topic = article.data.topic;
    if (!topic) {
      result.push(article);
    } else if (groups.get(topic)?.[0]?.id === article.id) {
      result.push(article);
    }
  }
  return result;
}

/**
 * Русское склонение по числу: pluralRu(2, ['версия','версии','версий']) → 'версии'.
 */
export function pluralRu(
  n: number,
  forms: [one: string, few: string, many: string],
): string {
  const mod100 = Math.abs(n) % 100;
  const mod10 = mod100 % 10;
  if (mod100 >= 11 && mod100 <= 14) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
}
