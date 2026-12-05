/**
 * Projetos exibidos no ProjTok. O primeiro é este próprio portfólio; os demais
 * são EXEMPLOS. Troque pelos seus projetos reais (e preencha repoUrl/liveUrl).
 */
import { mediaUrl, type Photo } from './media';

export { mediaUrl };

/** Imagem de capa de um projeto (opcional): print, mockup ou foto. */
export type ProjectImage = Photo;

/** Texto longo do autor sobre o projeto, exibido como comentário fixado. */
export interface ProjectComment {
  /** Título curto em destaque no início do comentário. */
  title: string;
  text: string;
  /** Links opcionais exibidos abaixo do texto (abrem em nova aba). */
  links?: { label: string; url: string }[];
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
    repoUrl: 'https://github.com/Systems-Kronos/kronos-app-mobile',
    comments: [
      {
        title: 'What it is',
        text: 'Kronos is a task management platform for teams. It was a group project, and the work is split across several repositories: the Android app, the web platform, REST APIs, a chatbot, and data analysis and BI work. The goal is to help employees and managers distribute and follow tasks without depending on direct contact, even when someone is absent.',
        links: [{ label: 'Systems-Kronos on GitHub', url: 'https://github.com/Systems-Kronos' }],
      },
      {
        title: 'My part: the mobile app',
        text: 'I built the Android app that employees use every day. It is written in Java with Android Studio and talks to the REST APIs through Retrofit and OkHttp. The stack also includes AndroidX Navigation and RecyclerView, WorkManager, and MPAndroidChart for the monthly progress chart. The repository is public under the MIT license.',
        links: [{ label: 'kronos-app-mobile repository', url: 'https://github.com/Systems-Kronos/kronos-app-mobile' }],
      },
      {
        title: 'What the app does',
        text: 'Employees log in (with password recovery by SMS) and see their daily progress and the tasks to do, with priority, assignment date and estimated time, and which ones were reallocated. They can report a problem in a task, schedule an absence with a short justification in an attendance calendar, follow a monthly progress chart, receive notifications, and ask a chatbot about the app.',
      },
      {
        title: 'The web side',
        text: 'Managers use the web platform: a task board with monthly counters (completed, in progress, pending and canceled), a search field and columns by status, where each card shows the assignee, priority and status. That part was handled by other people on the team.',
      },
      {
        title: 'Before the code: discovery',
        text: 'We started with value proposition canvases for two audiences. For employees, the product is an app to see assigned tasks, register absences with a justification, have tasks reallocated automatically and report problems. The main obstacles we mapped were resistance to adopting a new app and limited smartphone or internet access in some areas of the company. For managers, the focus is creating and assigning tasks, presence and progress statistics, and reliable data to decide. The main risk for both is wrong presence or progress data hurting trust in the system.',
      },
      {
        title: 'Architecture overview',
        text: 'The repository is one Android app written in Java, with about 70 source files split by layer. The ui folder has a Fragment and a ViewModel for each screen (home, calendar, chat, notifications, profile and others). Screens observe LiveData from their ViewModels, so the interface updates when the data arrives. The service folder wraps each backend call (tasks, calendar, authentication, users), config creates one Retrofit client per backend, and dto and Model hold the request, response and entity classes. The utils folder covers notifications, SMS and a small cache.',
      },
      {
        title: 'Backends and external services',
        text: 'The app talks to four services: a SQL Spring API and a NoSQL Spring API for the core data, both hosted on Render; a chatbot API that answers questions about the app; and Cloudinary for image uploads. Retrofit and OkHttp make the HTTP calls, and Gson converts the JSON into objects. The Android build also includes WorkManager, MPAndroidChart for the progress chart and Glide for images.',
      },
      {
        title: 'Delivery',
        text: 'A GitHub Actions workflow builds the app with JDK 17 on every push and pull request to the main and dev branches, so a broken build is caught before it is merged.',
      },
    ],
    gradient: 'linear-gradient(160deg, #2b0a52 0%, #e1b04a 100%)',
  },
  {
    id: 'constroo',
    title: 'Constroo Conecta',
    problem:
      'A marketplace app for used construction materials, built around sustainable cities (SDG 11) and a more dignified home for people who cannot afford new materials. Professionals can also advertise their services.',
    tags: ['Marketplace', 'SDG 11', 'Prototyping', 'Landing page', 'HTML', 'CSS'],
    images: [
      { src: mediaUrl('constroo-landing.png'), alt: 'Constroo landing page: the used construction materials marketplace and its advantages' },
      { src: mediaUrl('constroo-login.png'), alt: 'Constroo app welcome screen with options to continue as a visitor, create an account or sign in' },
      { src: mediaUrl('constroo-freelas.png'), alt: 'Constroo app services screen with professions and popular services' },
    ],
    repoUrl: 'https://github.com/ConstrooConecta/cc-dev1-landing-page-1o',
    comments: [
      {
        title: 'What it is',
        text: 'Constroo is an app to buy and sell used construction materials. People who have leftovers from a build can sell them instead of wasting them, and people who are building or renovating can find what they need at a lower price. On top of that, professionals can advertise their services in the same app.',
        links: [{ label: 'ConstrooConecta on GitHub', url: 'https://github.com/ConstrooConecta' }],
      },
      {
        title: 'Why it matters',
        text: 'The idea is aligned with SDG 11, sustainable cities and communities. Reusing materials reduces waste, and cheaper materials give more people the chance to improve their homes and live with more dignity. The services side adds work opportunities for people in the construction field.',
      },
      {
        title: 'My part: ideation and prototyping',
        text: 'I took part in the ideation of the product and I did all of the prototyping, designing the screens before they were built. The images in this post are examples: the welcome screen, where you can continue as a visitor, create an account or sign in, and the services screen, with search by service or specialty, professions and popular services with average prices.',
      },
      {
        title: 'My part: the landing page',
        text: 'I also created the landing page, the first thing people see. It presents the app as a marketplace of used materials, with a sign-up call to action and three advantages: money held by the app until the buyer confirms the delivery, easier selling by paying a little extra to highlight a product, and a support chatbot available 24 hours a day. The landing page repository is written in HTML and CSS, and the README says it was also integrated with a Java servlet and a PostgreSQL database.',
        links: [{ label: 'Landing page repository', url: 'https://github.com/ConstrooConecta/cc-dev1-landing-page-1o' }],
      },
      {
        title: 'A team project',
        text: 'Constroo was built by a team. The GitHub organization groups the landing page with a mobile app, SQL and NoSQL APIs, an automation (RPA) project, forms, and data models, each handled by different people.',
      },
      {
        title: 'Architecture overview',
        text: 'This repository holds the landing page, and it is built with plain static files: HTML pages (a download page and a second page), one stylesheet per page and an imagens folder. There is no build step; the browser opens the HTML files directly, and the pages share the same header and footer structure.',
      },
      {
        title: 'What is outside this repository',
        text: 'The README describes a Java servlet connected to a PostgreSQL database, so the landing page can be integrated with the rest of the product. Those backend files are not in this repository, so I only describe them as the README does. The wider organization keeps the mobile app, the SQL and NoSQL APIs, an automation project and the data models in separate repositories.',
      },
    ],
    gradient: 'linear-gradient(160deg, #0b2a2f 0%, #b79a5b 100%)',
  },
  {
    id: 'giftmemories',
    title: 'GiftMemories',
    problem:
      'A gift app that turns objects into memories: point the camera at the right object and a blurred message is revealed. Built with computer vision, encrypted texts and a single shareable .exe.',
    tags: ['Python', 'Computer vision', 'Encryption', 'Desktop app'],
    images: [
      { src: mediaUrl('giftsmemories-flowers.png'), alt: 'GiftMemories looking through the camera at a bouquet shown on a phone, with a blurred message waiting to be revealed' },
      { src: mediaUrl('giftsmemories-files.png'), alt: 'The folder generated when packaging the app, ending in a single Memorias.exe file' },
    ],
    comments: [
      {
        title: 'What it is',
        text: 'GiftMemories is a piece of software I made as a gift. The idea was to connect real objects to memories we shared: each memory is a text that starts blurred, and it only becomes readable when the app recognizes the object it belongs to.',
      },
      {
        title: 'How it works',
        text: 'The app opens the camera and keeps looking for a known category of object. While it finds nothing, it shows that it is searching. When the right object appears in front of the camera, the matching memory is revealed. That way the person discovers the memories little by little, one object at a time, instead of reading everything at once.',
      },
      {
        title: 'A challenge outside my stack',
        text: 'This was far from what I usually build, and the hardest part was computer vision: teaching the app to recognize objects through a camera, in real conditions, with different lighting and angles. I had to learn many new things to make it work, and it was one of the projects where I learned the most.',
      },
      {
        title: 'Making it shareable',
        text: 'The app had to be easy to hand over, and a zip full of files was not an option. Packaging the Python code generates a whole folder of auxiliary files, so I built it into a single executable of about 75 MB (the second image shows the build output and the final Memorias.exe). It runs by double-clicking, with nothing to install.',
      },
      {
        title: 'Protecting the surprise',
        text: 'If the texts were plain files, anyone could open them and read every memory without finding the objects. So the texts of the gift are encrypted and are only decrypted when the matching object is recognized, which keeps the discovery process from being bypassed.',
      },
    ],
    gradient: 'linear-gradient(160deg, #2a1218 0%, #c4577a 100%)',
  },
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

];
