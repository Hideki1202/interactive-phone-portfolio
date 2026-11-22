/**
 * Conteúdo do InstaMe. ATENÇÃO: bio, destaques e publicações são EXEMPLOS;
 * substitua pelo seu conteúdo real (e por fotos) antes de publicar.
 */
export const INSTA_PROFILE = {
  handle: 'matheus.hideki',
  name: 'Matheus Hideki',
  role: 'Software Developer',
  bio: 'I build interactive web experiences. Currently exploring React, TypeScript and good UX.',
  /** Preencha com a sua cidade e país. */
  location: 'Your City, Country',
};

export interface HighlightSlide {
  title: string;
  text: string;
}

export interface Highlight {
  id: string;
  label: string;
  /** Emoji-free glyph: first letter on a gradient. */
  gradient: string;
  slides: HighlightSlide[];
}

export const HIGHLIGHTS: readonly Highlight[] = [
  {
    id: 'education',
    label: 'Education',
    gradient: 'linear-gradient(135deg, #5b8fe0, #2a56c4)',
    slides: [
      { title: 'Education', text: 'Add your degree, school and years here.' },
      { title: 'Courses', text: 'Add certificates and courses that shaped your path.' },
    ],
  },
  {
    id: 'career',
    label: 'Career',
    gradient: 'linear-gradient(135deg, #2fb59a, #1f8a5b)',
    slides: [
      { title: 'Career', text: 'Add your current role and what you work on.' },
      { title: 'Next', text: 'Add the kind of role and team you are looking for.' },
    ],
  },
  {
    id: 'setup',
    label: 'Setup',
    gradient: 'linear-gradient(135deg, #f08a24, #d9467a)',
    slides: [{ title: 'Setup', text: 'Add your editor, tools and the gear you work with.' }],
  },
  {
    id: 'hobbies',
    label: 'Hobbies',
    gradient: 'linear-gradient(135deg, #a855f7, #5b8fe0)',
    slides: [{ title: 'Hobbies', text: 'Add what you enjoy outside of work.' }],
  },
];

export type PostType = 'event' | 'certificate' | 'behind the scenes' | 'milestone';

export interface Post {
  id: string;
  type: PostType;
  date: string;
  caption: string;
  gradient: string;
}

export const POSTS: readonly Post[] = [
  {
    id: 'launch',
    type: 'milestone',
    date: 'Nov 2026',
    caption: 'Started building this interactive phone portfolio. Every app is a section of my story.',
    gradient: 'linear-gradient(160deg, #1f3c88, #2fb59a)',
  },
  {
    id: 'behind',
    type: 'behind the scenes',
    date: 'Nov 2026',
    caption: 'Behind the scenes: swipe gestures, transitions and a cursor ball that follows the pointer.',
    gradient: 'linear-gradient(160deg, #3b1f6b, #d9467a)',
  },
  {
    id: 'cert',
    type: 'certificate',
    date: 'Sample',
    caption: 'Sample post. Replace it with a real certificate and tell the story behind it.',
    gradient: 'linear-gradient(160deg, #0f4c5c, #f08a24)',
  },
  {
    id: 'event',
    type: 'event',
    date: 'Sample',
    caption: 'Sample post. Replace it with a real event you attended or spoke at.',
    gradient: 'linear-gradient(160deg, #4a2a7a, #5b8fe0)',
  },
  {
    id: 'milestone-2',
    type: 'milestone',
    date: 'Sample',
    caption: 'Sample post. Replace it with a career milestone and what you learned.',
    gradient: 'linear-gradient(160deg, #1d6b4a, #9ff0dc)',
  },
  {
    id: 'behind-2',
    type: 'behind the scenes',
    date: 'Sample',
    caption: 'Sample post. Show how you work: sketches, boards, tests.',
    gradient: 'linear-gradient(160deg, #7a2a3b, #f08a24)',
  },
];
