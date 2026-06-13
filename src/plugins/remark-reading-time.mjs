import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

// Remark-плагин: считает время чтения по тексту статьи и кладёт его
// во frontmatter как minutesRead. Читается потом через
// remarkPluginFrontmatter.minutesRead в ArticleLayout.
export function remarkReadingTime() {
  return function (tree, { data }) {
    const textOnPage = toString(tree);
    const readingTime = getReadingTime(textOnPage);
    data.astro.frontmatter.minutesRead = Math.max(1, Math.round(readingTime.minutes));
  };
}
