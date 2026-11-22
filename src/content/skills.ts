/**
 * Skills exibidas no TechZap. ATENÇÃO: níveis, usos e projetos são EXEMPLOS;
 * ajuste para refletir a sua experiência real antes de publicar.
 */
import type { Photo } from './media';

export type SkillCategory = 'frontend' | 'backend' | 'design' | 'tools';

export const SKILL_CATEGORIES: readonly { id: 'all' | SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Front-end' },
  { id: 'backend', label: 'Back-end' },
  { id: 'design', label: 'Design' },
  { id: 'tools', label: 'Tools' },
];

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  /** Nível de 1 a 5. */
  level: number;
  summary: string;
  dailyUse: string;
  projects: string[];
  /** Cor do avatar da conversa, usada quando não há foto. */
  color: string;
  /** Logo ou foto da skill (opcional), em `public/media/`; sem ela aparece a inicial. */
  photo?: Photo;
}

export const SKILLS: readonly Skill[] = [
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    level: 4,
    summary: 'I build component-based interfaces with hooks, context and reducers.',
    dailyUse: 'Screens, navigation state and reusable UI pieces.',
    projects: ['Interactive Phone Portfolio'],
    color: '#2f80ed',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    level: 4,
    summary: 'Strict typing for data models, reducers and component props.',
    dailyUse: 'Everything I write for the web, from state to UI.',
    projects: ['Interactive Phone Portfolio'],
    color: '#3b6fd8',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    level: 4,
    summary: 'Layouts, animations and responsive design without UI frameworks.',
    dailyUse: 'Transitions, gestures feedback and theming with variables.',
    projects: ['Interactive Phone Portfolio'],
    color: '#8a5cf6',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    level: 3,
    summary: 'Scripts, tooling and small services.',
    dailyUse: 'Build tooling and automation scripts.',
    projects: ['Sample Project: Task Board API'],
    color: '#2fa84f',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'design',
    level: 3,
    summary: 'Wireframes and interface prototypes before coding.',
    dailyUse: 'Sketching screens and checking spacing and contrast.',
    projects: ['Interactive Phone Portfolio'],
    color: '#e5484d',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    level: 4,
    summary: 'Small focused commits, branches and clean history.',
    dailyUse: 'Every change goes through a branch and a commit.',
    projects: ['Interactive Phone Portfolio', 'Sample Project: Task Board API'],
    color: '#f08a24',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'tools',
    level: 3,
    summary: 'Fast dev server and static builds.',
    dailyUse: 'Dev server, builds and environment variables.',
    projects: ['Interactive Phone Portfolio'],
    color: '#a855f7',
  },
];

/** Mensagens da conversa de uma skill, todas exibidas de uma vez. */
export function skillMessages(skill: Skill): string[] {
  return [
    `Hi! I'm ${skill.name}.`,
    `My level: ${skill.level}/5. ${skill.summary}`,
    `Day to day: ${skill.dailyUse}`,
    `Used in: ${skill.projects.join(', ')}.`,
  ];
}
