import { formatPostDate, listPosts, type PostMeta } from '../../content/blog';
import { LINKEDIN_URL } from '../../content/contact';
import { blogHash, postHash } from '../../page/route';

export interface LocationDefinition {
  id: string;
  label: string;
  color: string;
}

/** Todos os locais abrem a mesma listagem de arquivos. */
export const LOCATIONS: readonly LocationDefinition[] = [
  { id: 'cloud', label: 'Cloud Drive', color: '#2f80ed' },
  { id: 'phone', label: 'On My Phone', color: '#2f80ed' },
  { id: 'shared', label: 'Shared Drive', color: '#2fa84f' },
  { id: 'deleted', label: 'Recently Deleted', color: '#2f80ed' },
];

export interface FileDefinition {
  id: string;
  /** Nome exibido, exatamente como o arquivo aparece na listagem. */
  name: string;
  kind: 'pdf' | 'txt';
  date: string;
  size: string;
}

const POSTS = listPosts();

export const FILES: readonly FileDefinition[] = [
  {
    id: 'blog',
    name: 'blog.txt',
    kind: 'txt',
    date: POSTS[0] ? formatPostDate(POSTS[0].date) : 'Dec 17, 2026',
    size: '1 KB',
  },
  { id: 'resume', name: 'resume.pdf', kind: 'pdf', date: 'Dec 14, 2026', size: '72 KB' },
  { id: 'wifi', name: 'wifi_password.txt', kind: 'txt', date: 'Nov 21, 2026', size: '1 KB' },
  { id: 'dont-open', name: 'do_not_open.txt', kind: 'txt', date: 'Nov 21, 2026', size: '1 KB' },
];

export interface NoteLink {
  label: string;
  url: string;
  /** Texto menor ao lado do link, como a data do post. */
  detail?: string;
}

export interface NoteDefinition {
  /** Parágrafos de texto simples. */
  paragraphs: string[];
  /** Link opcional exibido após o texto. */
  link?: { label: string; url: string };
  /** Lista de links exibida após o texto. Links `#/...` abrem na página, fora do celular. */
  links?: NoteLink[];
}

/** Nota "Blog": os três posts mais recentes e o link para todos. */
export function blogNote(posts: readonly PostMeta[]): NoteDefinition {
  return {
    paragraphs: [posts.length > 0 ? 'Latest posts from my blog:' : 'No posts yet.'],
    links: [
      ...posts.slice(0, 3).map((p) => ({ label: p.title, url: postHash(p.slug), detail: formatPostDate(p.date) })),
      { label: 'All posts', url: blogHash() },
    ],
  };
}

export const NOTES: Record<string, NoteDefinition> = {
  blog: blogNote(POSTS),
  wifi: { paragraphs: ['mylittledogsozzyandfred'] },
  'dont-open': {
    paragraphs: ['Hi! Since you opened it, now you have to follow me on LinkedIn:'],
    link: { label: LINKEDIN_URL, url: LINKEDIN_URL },
  },
};

/** Abre o PDF do currículo: baixa o arquivo e o abre em uma nova aba. */
export function openResume(): void {
  const url = `${import.meta.env.BASE_URL}cv/resume.pdf`;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.open(url, '_blank', 'noopener');
}
