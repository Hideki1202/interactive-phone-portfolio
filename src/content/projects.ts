/**
 * Projetos exibidos no ProjTok. O primeiro é este próprio portfólio; os demais
 * são EXEMPLOS. Troque pelos seus projetos reais (e preencha repoUrl/liveUrl).
 */
/** Imagem de capa de um projeto (opcional): print, mockup ou foto. */
export interface ProjectImage {
  /** Caminho do arquivo, normalmente em `public/media/` (veja `mediaUrl`). */
  src: string;
  /** Texto alternativo para leitores de tela. */
  alt: string;
}

/** Monta a URL de um arquivo de `public/media/`, respeitando o `base` do Vite. */
export function mediaUrl(file: string): string {
  return `${import.meta.env.BASE_URL}media/${file}`;
}

export interface Project {
  id: string;
  title: string;
  problem: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  /**
   * Imagem de capa do card. Coloque o arquivo em `public/media/` (formato vertical,
   * ~720x1280, JPG/PNG/WebP, idealmente abaixo de 300 KB). Ex.:
   * `image: { src: mediaUrl('meu-projeto.jpg'), alt: 'Tela inicial do projeto' }`.
   * Sem imagem (ou se ela falhar ao carregar), o card mostra o gradiente com a animação CSS.
   */
  image?: ProjectImage;
  /** Gradiente de fundo do card (fundo da imagem enquanto carrega, ou da animação CSS). */
  gradient: string;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'portfolio',
    title: 'Interactive Phone Portfolio',
    problem:
      'A portfolio that is a phone: visitors explore projects, skills and my story by using apps instead of scrolling a page.',
    tags: ['React', 'TypeScript', 'Vite', 'CSS'],
    repoUrl: 'https://github.com/Hideki1202/interactive-phone-portfolio',
    image: { src: mediaUrl('portfolio.svg'), alt: 'Home screen of the interactive phone portfolio' },
    gradient: 'linear-gradient(160deg, #1f3c88 0%, #2fb59a 100%)',
  },
  {
    id: 'task-board',
    title: 'Sample Project: Task Board API',
    problem: 'Example entry. Replace it with a real project and describe the problem it solved.',
    tags: ['Node.js', 'TypeScript'],
    gradient: 'linear-gradient(160deg, #3b1f6b 0%, #d9467a 100%)',
  },
  {
    id: 'design-system',
    title: 'Sample Project: Design System',
    problem: 'Example entry. Replace it with a real project and describe the problem it solved.',
    tags: ['Figma', 'CSS'],
    gradient: 'linear-gradient(160deg, #0f4c5c 0%, #f08a24 100%)',
  },
];
