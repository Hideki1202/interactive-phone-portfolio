/**
 * Conteúdo do InstaMe. ATENÇÃO: bio, destaques e publicações são EXEMPLOS;
 * substitua pelo seu conteúdo real antes de publicar.
 *
 * FOTOS: coloque os arquivos em `public/media/` e referencie com `mediaUrl`. Pode haver foto
 * no avatar (`avatar`), na capa de cada destaque (`cover`), em cada slide de destaque
 * (`image`) e em cada post (`images`, com várias fotos por post). Fotos fora da proporção
 * do espaço aparecem inteiras, com fundo sólido. Ex.: `images: [{ src: mediaUrl('foto.jpg'), alt: 'Descrição' }]`.
 */
import { mediaUrl, type Photo } from './media';

export interface InstaProfile {
  handle: string;
  name: string;
  role: string;
  bio: string;
  location: string;
  /** Foto do perfil; sem ela, aparecem as iniciais. */
  avatar?: Photo;
}

export const INSTA_PROFILE: InstaProfile = {
  handle: '@hxdekygg',
  name: 'Matheus Hideki',
  role: 'Software Developer',
  bio: 'Mobile & Web Developer specializing in Angular, NestJS, Kotlin, and React Native. Passionate about building responsive, scalable, and user-centric applications across web and mobile platforms.',
  /** Preencha com a sua cidade e país. */
  location: 'São Paulo, SP, Brazil',
};

export interface HighlightSlide {
  title: string;
  text: string;
  /** Foto de fundo do slide (opcional). */
  image?: Photo;
}

export interface Highlight {
  id: string;
  label: string;
  /** Emoji-free glyph: first letter on a gradient. */
  gradient: string;
  /** Foto da capa redonda do destaque; sem ela, aparece a inicial sobre o gradiente. */
  cover?: Photo;
  slides: HighlightSlide[];
}

export const HIGHLIGHTS: readonly Highlight[] = [
  {
    id: "education",
    label: "Education",
    gradient: "linear-gradient(135deg, #5b8fe0, #2a56c4)",
    slides: [
      {
        title: "Instituto J&F",
        text: "Integrated High School and Technical Course in Systems Analysis and Development, 2026.",
      },
      {
        title: "Academic projects",
        text: "ConstruConecta (2024), a marketplace for used construction materials, and Kronos (2025), a mobile solution to reduce the impact of industrial absenteeism. Both are in ProjTok.",
      },
      {
        title: "Awards",
        text: "Honorable mentions at OBMEP (2022 and 2023) and at Canguru de Matemática (2024 and 2025).",
        image: { src: mediaUrl("escola (3).jpeg"), alt: "Two Canguru de Matemática medals, from 2024 and 2025, held in a hand" },
      },
    ],
  },
  {
    id: "career",
    label: "Career",
    gradient: "linear-gradient(135deg, #2fb59a, #1f8a5b)",
    slides: [
      {
        title: "PicPay · Ecosystem & Audiences",
        text: "Jan 2026 to now. I build features for the PicPay app in the non-financial services ecosystem with React Native, such as travel, cinema, experiences and delivery.",
        image: { src: mediaUrl("trabalho.jpeg"), alt: "A group of people sitting in front of the PicPay logo at the PicPay office" },
      },
      {
        title: "PicPay · Internal Systems",
        text: "Sep 2024 to Jan 2026. I built internal applications with Angular and TypeScript on the front end and NestJS on the back end, including business continuity management, internal tools for the team and systems related to anti-money laundering.",
      },
      {
        title: "Athena · thesis project",
        text: "An internal platform to manage the learning paths, assessments and questions used to grant access licenses to data platforms. Angular on the front end, a NestJS BFF layer and FastAPI services.",
      },
      {
        title: "Travel Hub",
        text: "I developed features of the Travel Hub integrated into PicPay's Shop, working with React Native on the mobile experience of accessing travel services inside the app.",
      },
      {
        title: "Gazeta · volunteer designer",
        text: "Apr 2024 to Dec 2025. I used Figma to lay out the monthly editions of the school gazette, organizing the articles and the visual hierarchy of the content.",
        image: { src: mediaUrl("trabalho.png"), alt: "A Figma file with the covers designed for the school Gazeta videos" },
      },
    ],
  },
  {
    id: "setup",
    label: "Setup",
    gradient: "linear-gradient(135deg, #f08a24, #d9467a)",
    slides: [
      {
        title: "Languages",
        text: "Java, JavaScript, TypeScript, Python and Kotlin.",
      },
      {
        title: "Frameworks",
        text: "Angular, React, Spring, NestJS, React Native and FastAPI.",
      },
      {
        title: "Databases and tools",
        text: "PostgreSQL, MongoDB, Redis, Git, Docker, RabbitMQ, Figma and AWS.",
      },
      {
        title: "Ways of working",
        text: "Hands-on knowledge of agile methodologies, DevOps and SDD.",
      },
    ],
  },
];

export type PostType = 'event' | 'certificate' | 'behind the scenes' | 'milestone' | 'places' | 'school' | 'work' | 'pets';

export interface Post {
  id: string;
  type: PostType;
  date: string;
  caption: string;
  /** Fotos do post, em ordem; com mais de uma, o post ganha botões de anterior e próxima. */
  images?: Photo[];
  /** Fundo do post quando não há fotos (ou se elas não carregarem). */
  gradient: string;
}

export const POSTS: readonly Post[] = [
  {
    id: 'pets',
    type: 'pets',
    date: 'Nov 2026',
    caption: 'Meet Ozzy and Fred, my two dogs. A little human touch behind all the code.',
    images: [
      { src: mediaUrl('ozzyandfred (1).jpeg'), alt: 'Two shih tzu dogs, one black and white and one brown and white with a small red bow, looking at the camera' },
      { src: mediaUrl('ozzyandfred (2).jpeg'), alt: 'Two shih tzu dogs sitting side by side on a tiled step next to a blue wall' },
    ],
    gradient: 'linear-gradient(160deg, #8a5a2b, #f2c94c)',
  },
  {
    id: 'work',
    type: 'work',
    date: 'Nov 2026',
    caption:
      'My professional experience begins at PicPay, where I went from building internal web applications to developing the mobile products that make up PicPay\x27s Shop. I also volunteered at my school\x27s Gazeta, where I developed my design skills.',
    images: [
      { src: mediaUrl('trabalho.jpeg'), alt: 'A group of people sitting in front of the PicPay logo at the PicPay office' },
      { src: mediaUrl('trabalho (2).jpeg'), alt: 'A desk at PicPay with a laptop and a monitor showing a green PicPay slide about an award vote' },
      { src: mediaUrl('trabalho (1).jpeg'), alt: 'A desk at PicPay with a laptop and a monitor showing a code' },
      { src: mediaUrl('trabalho.png'), alt: 'A Figma file with the covers designed for the school Gazeta videos' },
    ],
    gradient: 'linear-gradient(160deg, #0b3d2e, #21c25e)',
  },
  {
    id: 'events',
    type: 'event',
    date: 'Nov 2026',
    caption:
      'I really enjoy events and going to spaces where I can learn new things. From FIAP NEXT to Google Cloud Summit Brasil and MongoDB.local São Paulo, plus hands-on workshops, every one of them teaches me something and brings me closer to people who love technology.',
    images: [
            { src: mediaUrl('events (3).jpeg'), alt: 'Event badges and lanyards, including MongoDB.local São Paulo, hanging in front of a keyboard and a code editor' },
      { src: mediaUrl('events (4).jpeg'), alt: 'A large hall at Google Cloud Summit Brasil with big screens and an audience at tables' },
      { src: mediaUrl('events (2).jpeg'), alt: 'Young people at wooden tables working with paper, rulers and materials in a hands-on workshop' },
      { src: mediaUrl('events (1).jpeg'), alt: 'The FIAP NEXT 2026 stage with a large banner and colorful lights' },
    ],
    gradient: 'linear-gradient(160deg, #3b1f6b, #4aa8ff)',
  },
  {
    id: 'school',
    type: 'school',
    date: 'Nov 2026',
    caption:
      'I studied at Instituto J&F, where I had the opportunity and the encouragement to carry out many projects, present them at exhibitions, and take part in math and computing competitions.',
    images: [
      { src: mediaUrl('escola (1).jpeg'), alt: 'A large group of people dressed in black posing outdoors in front of a building' },
      { src: mediaUrl('escola (2).jpeg'), alt: 'A team in blue shirts at a school exhibition with balloons and a stand, and a close-up of badges with QR codes' },
      { src: mediaUrl('escola(4).jpeg'), alt: 'A team in black shirts at the Kronos stand during an exhibition' },
      { src: mediaUrl('escola (3).jpeg'), alt: 'Two Canguru de Matemática medals, from 2024 and 2025, held in a hand' },
    ],
    gradient: 'linear-gradient(160deg, #1f3c88, #f2c94c)',
  },
  {
    id: 'places',
    type: 'places',
    date: 'Nov 2026',
    caption:
      'Brazilian, from São Paulo, SP. I love getting to know new places and making the most of every opportunity this city offers, from historic buildings and concert halls to exhibitions and streets full of color.',
    images: [
      { src: mediaUrl('places (1).jpeg'), alt: 'Historic buildings in downtown São Paulo under a blue sky' },
      { src: mediaUrl('places (2).jpeg'), alt: 'An old brick building and a small stone-covered house among trees' },
      { src: mediaUrl('places (3).jpeg'), alt: 'A concert hall with a large audience, seen from the balcony' },
      { src: mediaUrl('places (4).jpeg'), alt: 'An exhibition with framed posters and photographs on a red wall' },
      { src: mediaUrl('places (5).jpeg'), alt: 'A street covered by a canopy of blue, green, yellow and white fabric triangles' },
    ],
    gradient: 'linear-gradient(160deg, #1d6b4a, #f2c94c)',
  },
  {
    id: 'launch',
    type: 'milestone',
    date: 'Nov 2026',
    caption: 'Started building this interactive phone portfolio. Every app is a section of my story.',
    images: [{ src: mediaUrl('portfolio.svg'), alt: 'Illustration of the home screen of this interactive phone portfolio' }],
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
