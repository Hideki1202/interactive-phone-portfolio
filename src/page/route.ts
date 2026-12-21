/**
 * Rota por hash para a página de um projeto: `#/projects/<id>`.
 * Hash comum (`#projects`, `#phone`) continua sendo âncora dentro da página.
 */
const PROJECT_HASH = /^#\/projects\/([a-z0-9-]+)$/i;

/** Devolve o id do projeto da URL, ou null quando a página está na visão normal. */
export function projectIdFromHash(hash: string): string | null {
  const match = PROJECT_HASH.exec(hash);
  return match ? match[1] : null;
}

/** Hash que abre a página de um projeto. */
export function projectHash(id: string): string {
  return `#/projects/${id}`;
}

/** Rotas do blog: `#/blog`, `#/blog?tag=<tag>` e `#/blog/<slug>`. */
const BLOG_LIST_HASH = /^#\/blog\/?(?:\?(.*))?$/i;
const BLOG_POST_HASH = /^#\/blog\/([a-z0-9-]+)$/i;

/** Visão que a URL pede. `home` cobre o hash vazio e as âncoras de seção (`#projects`). */
export type View =
  | { kind: 'home' }
  | { kind: 'project'; id: string }
  | { kind: 'blog-list'; tag: string | null }
  | { kind: 'blog-post'; slug: string };

export function viewFromHash(hash: string): View {
  const projectId = projectIdFromHash(hash);
  if (projectId) return { kind: 'project', id: projectId };

  const post = BLOG_POST_HASH.exec(hash);
  if (post) return { kind: 'blog-post', slug: post[1].toLowerCase() };

  const list = BLOG_LIST_HASH.exec(hash);
  if (list) {
    const tag = new URLSearchParams(list[1] ?? '').get('tag')?.trim().toLowerCase();
    return { kind: 'blog-list', tag: tag || null };
  }

  return { kind: 'home' };
}

/** Hash da lista do blog, opcionalmente filtrada por uma tag. */
export function blogHash(tag?: string | null): string {
  return tag ? `#/blog?tag=${encodeURIComponent(tag)}` : '#/blog';
}

/** Hash que abre um post. */
export function postHash(slug: string): string {
  return `#/blog/${slug}`;
}

/** Chave estável da visão, para refazer efeitos quando ela muda. */
export function viewKey(view: View): string {
  switch (view.kind) {
    case 'home':
      return 'home';
    case 'project':
      return `project:${view.id}`;
    case 'blog-list':
      return 'blog';
    case 'blog-post':
      return `post:${view.slug}`;
  }
}
