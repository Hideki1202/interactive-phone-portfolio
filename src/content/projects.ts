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

/** Texto longo do autor sobre o projeto, exibido como comentário fixado. */
export interface ProjectComment {
  /** Título curto em destaque no início do comentário. */
  title: string;
  text: string;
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
  /**
   * Comentários do autor sobre o projeto. O "Read more" do card abre a seção de comentários
   * com estes textos; use-os para contar a história, o seu papel, a stack e os desafios.
   */
  comments?: ProjectComment[];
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
    comments: [
      {
        title: 'The idea',
        text: 'Most portfolios are a long scroll. I wanted something people explore, so the whole site is a phone: each part of my story is an app. Projects live in ProjTok, skills in TechZap, my journey in InstaMe, and the resume is hidden in Files.',
      },
      {
        title: 'How it works',
        text: 'Navigation follows real phone habits: swipe up from the bottom bar to go home, swipe from the side edges to go back, and every screen change is animated. A single reducer keeps the state, so each app remembers where you left it.',
      },
      {
        title: 'Stack',
        text: 'React, TypeScript and Vite, with plain CSS for layout, animations and gestures. No UI framework and no backend: it is a static site.',
      },
    ],
    gradient: 'linear-gradient(160deg, #1f3c88 0%, #2fb59a 100%)',
  },
  {
    id: 'kronos',
    title: 'Kronos Systems',
    problem:
      'Task management for teams: a mobile app with daily progress and an attendance calendar, plus a web board to manage tasks.',
    tags: ['Task management', 'Mobile', 'Web'],
    images: [
      { src: mediaUrl('kronos-home.png'), alt: 'Kronos mobile home: daily progress and tasks to do' },
      { src: mediaUrl('kronos-calendar.png'), alt: 'Kronos mobile attendance calendar' },
      { src: mediaUrl('kronos-web-tasks.png'), alt: 'Kronos web board to manage tasks' },
    ],
    comments: [
      {
        title: 'What it is',
        text: 'Kronos is a task management platform. On mobile, each person sees their daily progress and the tasks to do, with priority, assignment date and estimated time, and can see which tasks were reallocated. A banner lets them report an absence for the day.',
      },
      {
        title: 'Attendance calendar',
        text: 'A monthly calendar shows presence and absence days. A "Today" card asks whether you will be present and has a field for a short justification.',
      },
      {
        title: 'Web board',
        text: 'On the web, managers get a task board with monthly counters (completed, in progress, pending and canceled), a search field and columns by status. Each card shows the assignee, priority and status.',
      },
      {
        title: 'My role and challenges',
        text: 'Sample text: add your role, the team, the challenges you faced and what you learned from this project.',
      },
    ],
    gradient: 'linear-gradient(160deg, #2b0a52 0%, #e1b04a 100%)',
  },
  {
    id: 'task-board',
    title: 'Sample Project: Task Board API',
    problem: 'Example entry. Replace it with a real project and describe the problem it solved.',
    tags: ['Node.js', 'TypeScript'],
    comments: [{ title: 'About', text: 'Sample text: add your own notes about this project here.' }],
    gradient: 'linear-gradient(160deg, #3b1f6b 0%, #d9467a 100%)',
  },
  {
    id: 'design-system',
    title: 'Sample Project: Design System',
    problem: 'Example entry. Replace it with a real project and describe the problem it solved.',
    tags: ['Figma', 'CSS'],
    comments: [{ title: 'About', text: 'Sample text: add your own notes about this project here.' }],
    gradient: 'linear-gradient(160deg, #0f4c5c 0%, #f08a24 100%)',
  },
];
