export const LINKEDIN_URL = 'https://www.linkedin.com/in/matheus-hideki-oshiro-ueno/';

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

export const FILES: readonly FileDefinition[] = [
  { id: 'resume', name: 'curriculo.pdf', kind: 'pdf', date: 'Nov 21, 2026', size: '1 KB' },
  { id: 'wifi', name: 'senha_wifi.txt', kind: 'txt', date: 'Nov 21, 2026', size: '1 KB' },
  { id: 'dont-open', name: 'não_abra.txt', kind: 'txt', date: 'Nov 21, 2026', size: '1 KB' },
];

export interface NoteDefinition {
  /** Parágrafos de texto simples. */
  paragraphs: string[];
  /** Link opcional exibido após o texto. */
  link?: { label: string; url: string };
}

export const NOTES: Record<string, NoteDefinition> = {
  wifi: { paragraphs: ['meuscachorrinhosozzyefred'] },
  'dont-open': {
    paragraphs: ['Hi! Since you opened it, now you have to follow me on LinkedIn:'],
    link: { label: LINKEDIN_URL, url: LINKEDIN_URL },
  },
};

/** Abre o PDF do currículo: baixa o arquivo e o abre em uma nova aba. */
export function openResume(): void {
  const url = `${import.meta.env.BASE_URL}cv/curriculo.pdf`;
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'curriculo.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.open(url, '_blank', 'noopener');
}
