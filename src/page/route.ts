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
