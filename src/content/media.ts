/** Foto ou imagem exibida nos apps (capas de projetos, posts, destaques, avatar). */
export interface Photo {
  /** Caminho do arquivo, normalmente em `public/media/` (veja `mediaUrl`). */
  src: string;
  /** Texto alternativo para leitores de tela. */
  alt: string;
  /**
   * Cor do fundo sólido usada quando a imagem aparece inteira, sem preencher a área.
   * Opcional: por padrão a cor é tirada dos cantos da própria imagem.
   */
  background?: string;
}

/** Monta a URL de um arquivo de `public/media/`, respeitando o `base` do Vite. */
export function mediaUrl(file: string): string {
  // encodeURI: nomes de arquivo com espaços ou parênteses, como "places (1).jpeg".
  return `${import.meta.env.BASE_URL}media/${encodeURI(file)}`;
}
