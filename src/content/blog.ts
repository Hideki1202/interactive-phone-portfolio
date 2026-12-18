/**
 * Posts do blog. Cada arquivo de `posts/*.md` vira um módulo pelo plugin `plugins/posts.ts`:
 * os metadados entram já no carregamento (leves), e o corpo só quando o post é aberto.
 */
import { adjacentPosts, sortPosts, type PostHeading, type PostMeta } from './blogIndex';

export interface PostBody {
  html: string;
  headings: PostHeading[];
}

const metas = import.meta.glob<PostMeta>('./posts/*.md', { query: '?meta', import: 'meta', eager: true });
const bodies = import.meta.glob<PostBody>('./posts/*.md');

/** Em produção, rascunhos ficam de fora; no `npm run dev`, aparecem para revisão. */
const POSTS = sortPosts(Object.values(metas), !import.meta.env.PROD);
const PATH_BY_SLUG = new Map(Object.keys(bodies).map((path) => [path.replace(/^.*\/|\.md$/g, ''), path]));

export function listPosts(): PostMeta[] {
  return POSTS;
}

export function findPost(slug: string): PostMeta | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function adjacent(slug: string): { previous?: PostMeta; next?: PostMeta } {
  return adjacentPosts(POSTS, slug);
}

/** Carrega o corpo de um post visível; devolve undefined para slug desconhecido ou rascunho escondido. */
export async function loadPostBody(slug: string): Promise<PostBody | undefined> {
  const path = PATH_BY_SLUG.get(slug);
  if (!path || !findPost(slug)) return undefined;
  const mod = await bodies[path]();
  return { html: mod.html, headings: mod.headings };
}

export { formatPostDate, filterByTag, tagsOf } from './blogIndex';
export type { PostHeading, PostMeta };
