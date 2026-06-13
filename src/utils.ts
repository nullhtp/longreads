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
