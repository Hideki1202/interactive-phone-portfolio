import type { CSSProperties } from 'react';
import {
  selectAboutCards,
  selectExperience,
  selectProjects,
  selectSkills,
} from '../content/summary';
import { RECENT_POSTS } from '../content/recent';
import { AboutCarousel } from './AboutCarousel';
import { ContactCard } from './ContactCard';
import { Hl, SectionHeader } from './SectionHeader';
import { SkillsCarousel } from './SkillsCarousel';
import { listPosts } from '../content/blog';
import { blogHash, postHash, projectHash } from './route';

/** Resumo convencional depois do celular. Todo o conteúdo vem de content/summary.ts. */
export function Summary() {
  const aboutCards = selectAboutCards();
  const experience = selectExperience();
  const projects = selectProjects();
  const skills = selectSkills();
  const latestPost = listPosts()[0];
  // Cartões sem foto alternam entre azul, escuro e claro.
  let plain = 0;

  return (
    <section id="summary" className="summary" aria-label="Summary">
      <div className="summary__grid">
        <section id="about" className="summary__block bg-glow" data-animate aria-labelledby="about-title">
          <SectionHeader
            id="about-title"
            index={1}
            label="About"
            ghost="hello"
            title={
              <>
                The person behind the <Hl>phone.</Hl>
              </>
            }
            lead="Where I studied, where I work and what I care about."
          />
          <AboutCarousel cards={aboutCards} />
        </section>

        <section id="experience" className="summary__block bg-grid-glow" aria-labelledby="experience-title">
          <SectionHeader
            id="experience-title"
            index={2}
            label="Experience"
            ghost="work"
            align="end"
            title={
              <>
                Where I've been <Hl>building.</Hl>
              </>
            }
            lead="The teams, the products and the stacks I worked with."
          />
          <ol className="mosaic">
            {experience.map((e, i) => {
              const tone = e.image ? 'photo' : (['accent', 'dark', 'light'] as const)[plain++ % 3];
              return (
                <li key={e.id} className="tile" data-tone={tone} data-slot={i} data-animate style={{ "--d": i } as CSSProperties}>
                  {e.image && (
                    <img className="tile__image" src={e.image.src} alt={e.image.alt} loading="lazy" decoding="async" />
                  )}
                  <div className="tile__body">
                    <p className="tile__org">{e.organization}</p>
                    <h3 className="tile__role">{e.role}</h3>
                    {e.period && <p className="tile__period">{e.period}</p>}
                    <p className="tile__summary">{e.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <h3 className="t-headline timeline-title">Timeline</h3>
          <ol className="experience">
            {experience.map((e) => (
              <li
                key={e.id}
                className="experience__item"
                data-current={e.period && /\bnow\b/i.test(e.period) ? 'true' : undefined}
              >
                {e.period && <p className="experience__period">{e.period}</p>}
                <h4 className="t-headline">{e.organization}</h4>
                <p className="experience__role">{e.role}</p>
                <p className="experience__summary">{e.summary}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section id="recent" className="summary__block bg-dots" data-animate aria-labelledby="recent-title">
        <SectionHeader
          id="recent-title"
          index={3}
          label="Lately"
          ghost="news"
          title={
            <>
              What I've been <Hl>up to.</Hl>
            </>
          }
          lead="Recent milestones, first shared on LinkedIn."
        />
        <ul className="recent">
          {RECENT_POSTS.map((post, i) => (
            <li key={post.id} className="recent__card" data-animate style={{ "--d": i } as CSSProperties}>
              <h3 className="t-headline">{post.title}</h3>
              <p className="t-secondary">{post.summary}</p>
              <a className="link" href={post.url} target="_blank" rel="noreferrer noopener">
                Read the post on LinkedIn
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" className="summary__block bg-grid-glow bg-grid-glow--right" aria-labelledby="projects-title">
        <SectionHeader
          id="projects-title"
          index={4}
          label="Projects"
          ghost="made"
          align="end"
          title={
            <>
              Things I <Hl>made.</Hl>
            </>
          }
          lead="Each one with the problem it solves and how it is built."
        />
        <ul className="projects">
          {projects.map((p, i) => (
            <li key={p.id} className="project" data-animate style={{ "--d": i } as CSSProperties}>
              {p.image ? (
                <img
                  className="project__image"
                  src={p.image.src}
                  alt={p.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="project__image" style={{ background: p.gradient }} aria-hidden="true" />
              )}
              <div className="project__body">
                <h3 className="t-headline">{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags" aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t} className="t-caption tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="project__links">
                  <a className="link" href={projectHash(p.id)}>
                    View case
                    <span className="sr-only"> for {p.title}</span>
                  </a>
                  {p.links.map((l) => (
                    <a key={l.url} className="link" href={l.url} target="_blank" rel="noreferrer noopener">
                      {l.label}
                      <span className="sr-only"> for {p.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className="summary__block bg-glow" data-animate aria-labelledby="skills-title">
        <SectionHeader
          id="skills-title"
          index={5}
          label="Skills"
          ghost="stack"
          title={
            <>
              My <Hl>toolbox.</Hl>
            </>
          }
          lead="The languages and tools I use, and how I use each one."
        />
        <SkillsCarousel skills={skills} />
      </section>

      <section id="blog-callout" className="summary__block blog-callout bg-grid-glow bg-grid-glow--right" data-animate aria-labelledby="blog-callout-title">
        <p className="section-head__eyebrow">
          <span className="section-head__index">06</span>
          <span className="section-head__rule" aria-hidden="true" />
          Blog
        </p>
        <h2 id="blog-callout-title" className="blog-callout__title">
          Hey, I also have a <span className="blog-callout__accent">blog.</span>
        </h2>
        <p className="t-headline blog-callout__lead">
          Case studies, lessons learned and technical notes from my projects.
        </p>
        <div className="blog-callout__actions">
          <a className="btn btn--primary" href={blogHash()}>
            Read the blog
          </a>
          {latestPost && (
            <a className="link" href={postHash(latestPost.slug)}>
              Latest: {latestPost.title}
            </a>
          )}
        </div>
      </section>

      <section id="contact" className="summary__block bg-grid-glow" data-animate aria-labelledby="contact-title">
        <ContactCard titleId="contact-title" />
      </section>
    </section>
  );
}
