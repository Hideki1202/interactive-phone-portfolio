/**
 * Regras puras do índice do blog (sem import.meta.glob), para poder testar com dados de exemplo.
 * `blog.ts` aplica estas funções aos posts reais.
 */
import type { PostMeta } from '../../plugins/posts';

export type { PostHeading, PostMeta } from '../../plugins/posts';

/** Posts visíveis, do mais novo ao mais antigo. Rascunhos só entram quando `includeDrafts`. */
export function sortPosts(posts: readonly PostMeta[], includeDrafts: boolean): PostMeta[] {
  return posts
    .filter((p) => includeDrafts || !p.draft)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

/** Vizinhos de um post na lista ordenada: `previous` é o mais antigo, `next` o mais novo. */
export function adjacentPosts(
  posts: readonly PostMeta[],
  slug: string,
): { previous?: PostMeta; next?: PostMeta } {
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) return {};
  return { previous: posts[i + 1], next: posts[i - 1] };
}

/** Tags usadas pelos posts, sem repetição, em ordem alfabética. */
export function tagsOf(posts: readonly PostMeta[]): string[] {
  return [...new Set(posts.flatMap((p) => p.tags))].sort();
}

/** Posts com a tag; sem tag (ou com uma que ninguém usa), todos. */
export function filterByTag(posts: readonly PostMeta[], tag: string | null): PostMeta[] {
  if (!tag || !posts.some((p) => p.tags.includes(tag))) return [...posts];
  return posts.filter((p) => p.tags.includes(tag));
}

/** Data do post no formato do site, por exemplo "Dec 17, 2026". */
export function formatPostDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
