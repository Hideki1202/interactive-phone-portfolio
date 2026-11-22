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
  /**
   * Cor do fundo sólido usada quando a imagem aparece inteira, sem preencher o card.
   * Opcional: por padrão a cor é tirada dos cantos da própria imagem.
   */
  background?: string;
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
   * Imagens do card, em ordem; com mais de uma, o card ganha botões de anterior e próxima.
   * Coloque os arquivos em `public/media/` (JPG/PNG/WebP). Imagens que não têm a proporção
   * ou a resolução do card aparecem inteiras, completadas com um fundo sólido. Ex.:
   * `images: [{ src: mediaUrl('tela-1.png'), alt: 'Tela inicial' }]`.
   * Sem imagens (ou se nenhuma carregar), o card mostra o gradiente com a animação CSS.
   */
  images?: ProjectImage[];
  /** Gradiente de fundo do card, usado na animação CSS quando não há imagens. */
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
    images: [{ src: mediaUrl('portfolio.svg'), alt: 'Home screen of the interactive phone portfolio' }],
    gradient: 'linear-gradient(160deg, #1f3c88 0%, #2fb59a 100%)',
  },
  {
    id: 'kronos',
    title: 'Kronos',
    problem:
      'Task management for teams: a mobile app with daily progress and an attendance calendar, plus a web board to manage tasks.',
    tags: ['Task management', 'Mobile', 'Web'],
    images: [
      { src: mediaUrl('kronos-home.png'), alt: 'Kronos mobile home: daily progress and tasks to do' },
      { src: mediaUrl('kronos-calendar.png'), alt: 'Kronos mobile attendance calendar' },
      { src: mediaUrl('kronos-web-tasks.png'), alt: 'Kronos web board to manage tasks' },
    ],
    gradient: 'linear-gradient(160deg, #2b0a52 0%, #e1b04a 100%)',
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
