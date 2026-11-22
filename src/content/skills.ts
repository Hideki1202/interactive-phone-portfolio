/**
 * Skills exibidas no TechZap. Cada skill é um contato: o avatar é o símbolo da tecnologia
 * (arquivos em `public/media/stack/`, desenhados no projeto) e a conversa traz detalhes
 * específicos de como a uso. Para usar o logotipo oficial, troque o arquivo de `photo`.
 */
import { mediaUrl, type Photo } from "./media";

export type SkillCategory = "frontend" | "mobile" | "backend" | "design" | "tools";

export const SKILL_CATEGORIES: readonly { id: "all" | SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Front-end" },
  { id: "mobile", label: "Mobile" },
  { id: "backend", label: "Back-end" },
  { id: "design", label: "Design" },
  { id: "tools", label: "Tools" },
];

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  /** Frase curta exibida na lista de conversas. */
  summary: string;
  /** Mensagens da conversa, todas exibidas de uma vez (sem efeito de digitação). */
  messages: string[];
  /** Cor do avatar, usada quando não há símbolo. */
  color: string;
  /** Símbolo da tecnologia, exibido como foto do contato. */
  photo?: Photo;
}

const stack = (file: string, name: string): Photo => ({
  src: mediaUrl(`stack/${file}.svg`),
  alt: `${name} symbol`,
});

export const SKILLS: readonly Skill[] = [
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    color: "#3178c6",
    photo: stack("typescript", "TypeScript"),
    summary: "My main language for web work, used with Angular and NestJS.",
    messages: [
      "TypeScript is the language I use the most for web work. It is the base of Angular, so I write it every day on the front end, and I also use it on the back end with NestJS.",
      "I used it in my thesis project, Athena, and in the internal applications I built at PicPay, where typed models and interfaces keep the front end and the back end speaking the same language.",
      "I rely on strict typing, interfaces, generics and union types, and I type the API responses too, so mistakes show up while I am writing the code and not in production.",
      "This portfolio is also written in TypeScript, with typed actions, a reducer and unit tests.",
    ],
  },
  {
    id: "angular",
    name: "Angular",
    category: "frontend",
    color: "#dd0031",
    photo: stack("angular", "Angular"),
    summary: "My main front-end framework for internal applications.",
    messages: [
      "Angular is my main front-end framework. It is what I used to build the internal applications at PicPay (Sep 2024 to Jan 2026) and the web interface of Athena, my thesis project.",
      "I like how it organizes an application: components, services, routing and forms in a clear structure, which makes large internal tools easier for a team to maintain.",
      "Together with TypeScript on the front end and a NestJS layer behind it, it let me deliver complete tools, from the screens to the API.",
    ],
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "backend",
    color: "#e0234e",
    photo: stack("nestjs", "NestJS"),
    summary: "The server side of my web projects and the BFF layer of Athena.",
    messages: [
      "NestJS is what I use on the server side of web projects. In the internal applications at PicPay, it was the back end behind the Angular screens.",
      "In Athena, I use it to build the BFF (backend for frontend) layer: an intermediate layer between the Angular interface and the other services.",
      "The BFF shapes the data for what each screen needs, so the front end does not depend on the details of every service, and the calls are easier to combine, secure and evolve.",
      "It also keeps everything in TypeScript, from the interface to the BFF.",
    ],
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    color: "#059487",
    photo: stack("fastapi", "FastAPI"),
    summary: "Python services for corporate environments like Databricks Apps.",
    messages: [
      "FastAPI is what I use to build the back-end services of Athena, in Python.",
      "I needed it for a better integration with the corporate environments I had to work with, such as Databricks Apps, where a Python service is a natural fit.",
      "Athena manages the learning paths, assessments and questions used to grant access licenses to data platforms, so the services behind it had to talk well with that data world.",
      "Its typed models and automatic documentation also make the contract with the BFF layer clear.",
    ],
  },
  {
    id: "python",
    name: "Python",
    category: "backend",
    color: "#3776ab",
    photo: stack("python", "Python"),
    summary: "Services with FastAPI and projects like GiftMemories.",
    messages: [
      "Python is my language for services and for experiments. In Athena, I build back-end services with FastAPI.",
      "GiftMemories, a software I built as a gift, is also in Python: it uses the camera to recognize objects, and I packaged it into a single executable so it was easy to share.",
    ],
  },
  {
    id: "react-native",
    name: "React Native",
    category: "mobile",
    color: "#20232a",
    photo: stack("react-native", "React Native"),
    summary: "What I use at PicPay today, including the Shop and the Travel Hub.",
    messages: [
      "React Native is what I use at PicPay today, on the Ecosystem & Audiences team (since Jan 2026).",
      "I build and evolve features of the PicPay app in the non-financial services ecosystem, such as travel, cinema, experiences and delivery, and I worked on the Travel Hub integrated into PicPay's Shop.",
      "It is where my web and mobile experience come together: the same care with interfaces, but with the details of a real app used by many people.",
    ],
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
    color: "#20232a",
    photo: stack("react", "React"),
    summary: "The library behind this portfolio.",
    messages: [
      "This portfolio is built with React, using hooks, context and a reducer to keep the state of every app, so each one remembers where you left it.",
      "Many of its ideas carry over to React Native, which makes moving between web and mobile easier.",
    ],
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    color: "#5382a1",
    photo: stack("java", "Java"),
    summary: "The Kronos Android app and the ConstruConecta admin area.",
    messages: [
      "Java is behind my Android work: I built the Kronos mobile app in Java with Android Studio, using Retrofit to talk to the REST APIs.",
      "In ConstruConecta, I used Java with JSP to implement an admin area with CRUD operations.",
    ],
  },
  {
    id: "css",
    name: "CSS",
    category: "frontend",
    color: "#2965f1",
    photo: stack("css", "CSS"),
    summary: "Layouts, animations and gestures without UI frameworks.",
    messages: [
      "I like building interfaces with plain CSS. This portfolio uses it for the phone layout, the screen transitions and the feedback of the gestures, with no UI framework.",
      "I also used HTML and CSS to build the landing page of ConstruConecta.",
    ],
  },
  {
    id: "git",
    name: "Git",
    category: "tools",
    color: "#f05033",
    photo: stack("git", "Git"),
    summary: "Advanced workflows and commit conventions in collaborative projects.",
    messages: [
      "Git is part of my daily routine, and almost every project I do is collaborative: school projects with several teammates and real code reviewed by other engineers at work.",
      "I use a branch for every change and keep the commits small and focused. I follow the Conventional Commits pattern (feat, fix, docs, refactor...), so the history reads like a changelog. This portfolio was built that way, one commit per small change.",
      "Beyond the basics, I rely on more advanced behaviors: rebasing to keep a clean history, cherry-picking fixes between branches, stashing work in progress, resolving merge conflicts and reviewing diffs before opening a pull request.",
      "Collaboration is where it matters most. Kronos and ConstruConecta had several people working in parallel across different repositories, and a clear branching flow with good commit messages is what kept us from stepping on each other.",
    ],
  },
  {
    id: "sdd",
    name: "SDD",
    category: "tools",
    color: "#6c4bd6",
    photo: stack("sdd", "SDD"),
    summary: "Spec-driven development, and how I keep up with new standards.",
    messages: [
      "SDD, spec-driven development, is how I like to start a feature: first write down what the system must do, with scenarios that can be checked, then build it.",
      "I keep learning new standards and practices as they appear, and I try them in real projects. This portfolio is an example: every feature has a spec with scenarios, and the code follows it.",
    ],
  },
  {
    id: "data",
    name: "Data & infra",
    category: "tools",
    color: "#1f6f6a",
    photo: stack("data", "Data and infrastructure"),
    summary: "PostgreSQL, MongoDB, Redis, RabbitMQ, Docker and AWS.",
    messages: [
      "My toolbox for data and infrastructure includes PostgreSQL, MongoDB, Redis, RabbitMQ, Docker and AWS.",
      "PostgreSQL was the database behind the ConstruConecta platform, and I keep learning about the others, including at events like MongoDB.local São Paulo.",
    ],
  },
  {
    id: "figma",
    name: "Figma",
    category: "design",
    color: "#2c2c2c",
    photo: stack("figma", "Figma"),
    summary: "From the school Gazeta to the prototypes of ConstruConecta.",
    messages: [
      "Figma is where I do my design work. My first big use of it was the school Gazeta, as a volunteer editorial designer (Apr 2024 to Dec 2025).",
      "There I laid out the monthly editions: I organized the articles and built the visual hierarchy of content about technology, the financial market and school life, always aiming for pages that were consistent and easy to read.",
      "That experience taught me layout, visual hierarchy, consistency and working with a recurring deadline, and I carry all of it into my front-end work.",
      "I also used Figma to prototype the screens of ConstruConecta, defining the interface and the user experience before the code.",
    ],
  },
];

/** Mensagens da conversa de uma skill, todas exibidas de uma vez. */
export function skillMessages(skill: Skill): string[] {
  return [`Hi! I'm ${skill.name}.`, ...skill.messages];
}
