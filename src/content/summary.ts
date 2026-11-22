/**
 * Seletores do resumo convencional. Leem os mesmos módulos que os apps do celular
 * (fonte única); os parâmetros existem para os testes passarem dados alterados.
 */
import { CAREER, type CareerEntry } from './career';
import { EMAIL, EMAIL_HREF, GITHUB_URL, LINKEDIN_URL, PROFILE, type Profile } from './contact';
import { INSTA_PROFILE, type InstaProfile } from './instagram';
import type { Photo } from './media';
import { PROJECTS, type Project } from './projects';
import { SKILLS, type Skill } from './skills';

export const RESUME_URL = `${import.meta.env.BASE_URL}cv/resume.pdf`;

export interface AboutSummary {
  name: string;
  title: string;
  bio: string;
  photo?: Photo;
}

export function selectAbout(
  profile: Profile = PROFILE,
  insta: Pick<InstaProfile, 'bio'> = INSTA_PROFILE,
): AboutSummary {
  return { name: profile.name, title: profile.title, bio: insta.bio, photo: profile.photo };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  summary: string;
  image?: Photo;
}

export function selectExperience(career: readonly CareerEntry[] = CAREER): ExperienceItem[] {
  return career.map(({ id, organization, role, period, summary, image }) => ({
    id,
    organization,
    role,
    period,
    summary,
    image,
  }));
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: Photo;
  /** Fundo do cartão quando o projeto não tem imagem. */
  gradient: string;
  links: { label: string; url: string }[];
}

export function selectProjects(projects: readonly Project[] = PROJECTS): ProjectItem[] {
  return projects.map((p) => {
    const links: { label: string; url: string }[] = [];
    if (p.repoUrl) links.push({ label: 'Source code', url: p.repoUrl });
    if (p.liveUrl) links.push({ label: 'Live site', url: p.liveUrl });
    return {
      id: p.id,
      title: p.title,
      description: p.problem,
      tags: p.tags,
      image: p.images?.[0],
      gradient: p.gradient,
      links,
    };
  });
}

export interface SkillItem {
  id: string;
  name: string;
  summary: string;
  symbol?: Photo;
}

export function selectSkills(skills: readonly Skill[] = SKILLS): SkillItem[] {
  return skills.map((s) => ({ id: s.id, name: s.name, summary: s.summary, symbol: s.photo }));
}

export interface ContactLink {
  id: string;
  label: string;
  href: string;
  external: boolean;
}

export function selectContact(
  links: { linkedin: string; github: string; email: string; emailHref: string } = {
    linkedin: LINKEDIN_URL,
    github: GITHUB_URL,
    email: EMAIL,
    emailHref: EMAIL_HREF,
  },
): ContactLink[] {
  return [
    { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, external: true },
    { id: 'github', label: 'GitHub', href: links.github, external: true },
    { id: 'email', label: links.email, href: links.emailHref, external: false },
  ];
}
