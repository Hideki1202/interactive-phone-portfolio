import { mediaUrl, type Photo } from './media';

/** Uma experiência profissional ou acadêmica. Fonte única do InstaMe (Career) e do resumo da página. */
export interface CareerEntry {
  id: string;
  organization: string;
  role: string;
  /** Período em texto, quando existe (ex.: "Jan 2026 to now"). */
  period?: string;
  summary: string;
  /** Título curto do slide no destaque Career do InstaMe. */
  slideTitle: string;
  image?: Photo;
}

/** Ordem cronológica inversa (mais recente primeiro). */
export const CAREER: CareerEntry[] = [
  {
    id: 'picpay-ecosystem',
    organization: 'PicPay',
    role: 'Ecosystem & Audiences',
    period: 'Jan 2026 to now',
    summary:
      'I build features for the PicPay app in the non-financial services ecosystem with React Native, such as travel, cinema, experiences and delivery.',
    slideTitle: 'PicPay · Ecosystem & Audiences',
    image: {
      src: mediaUrl('trabalho.jpeg'),
      alt: 'A group of people sitting in front of the PicPay logo at the PicPay office',
    },
  },
  {
    id: 'picpay-internal',
    organization: 'PicPay',
    role: 'Internal Systems',
    period: 'Sep 2024 to Jan 2026',
    summary:
      'I built internal applications with Angular and TypeScript on the front end and NestJS on the back end, including business continuity management, internal tools for the team and systems related to anti-money laundering.',
    slideTitle: 'PicPay · Internal Systems',
  },
  {
    id: 'athena',
    organization: 'Athena',
    role: 'Thesis project',
    summary:
      'An internal platform to manage the learning paths, assessments and questions used to grant access licenses to data platforms. Angular on the front end, a NestJS BFF layer and FastAPI services.',
    slideTitle: 'Athena · thesis project',
  },
  {
    id: 'travel-hub',
    organization: 'PicPay',
    role: 'Travel Hub',
    summary:
      "I developed features of the Travel Hub integrated into PicPay's Shop, working with React Native on the mobile experience of accessing travel services inside the app.",
    slideTitle: 'Travel Hub',
  },
  {
    id: 'gazeta',
    organization: 'Gazeta',
    role: 'Volunteer designer',
    period: 'Apr 2024 to Dec 2025',
    summary:
      'I used Figma to lay out the monthly editions of the school gazette, organizing the articles and the visual hierarchy of the content.',
    slideTitle: 'Gazeta · volunteer designer',
    image: {
      src: mediaUrl('trabalho.png'),
      alt: 'A Figma file with the covers designed for the school Gazeta videos',
    },
  },
];

/** Texto de um slide: o período vem antes do resumo, quando existe. */
export function careerSlideText(entry: CareerEntry): string {
  return entry.period ? `${entry.period}. ${entry.summary}` : entry.summary;
}
