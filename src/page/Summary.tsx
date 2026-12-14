import type { CSSProperties } from 'react';
import {
  RESUME_URL,
  selectAboutCards,
  selectContact,
  selectExperience,
  selectProjects,
  selectSkills,
} from '../content/summary';
import { EMAIL } from '../content/contact';
import { RECENT_POSTS } from '../content/recent';
import { AboutCarousel } from './AboutCarousel';
import { ContactForm } from './ContactForm';
import { SkillsCarousel } from './SkillsCarousel';
import { focusPhone } from './focusPhone';
import { projectHash } from './route';

/** Resumo convencional depois do celular. Todo o conteúdo vem de content/summary.ts. */
export function Summary() {
  const aboutCards = selectAboutCards();
  const experience = selectExperience();
  const projects = selectProjects();
  const skills = selectSkills();
  const contact = selectContact();
  // Cartões sem foto alternam entre azul, escuro e claro.
  let plain = 0;

  return (
    <section id="summary" className="summary" aria-label="Summary">
      <div className="summary__grid">
        <section id="about" className="summary__block bg-glow" data-animate aria-labelledby="about-title">
          <h2 id="about-title" className="t-title">
            About
          </h2>
          <AboutCarousel cards={aboutCards} />
        </section>

        <section id="experience" className="summary__block bg-grid-glow" aria-labelledby="experience-title">
          <h2 id="experience-title" className="t-title">
            Experience
          </h2>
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
        <h2 id="recent-title" className="t-title">
          What I've been up to
        </h2>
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
        <h2 id="projects-title" className="t-title">
          Projects
        </h2>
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
        <h2 id="skills-title" className="t-title">
          Skills
        </h2>
        <SkillsCarousel skills={skills} />
      </section>

      <section id="contact" className="summary__block bg-grid-glow" data-animate aria-labelledby="contact-title">
        <div className="cta-card">
          <div className="cta-card__intro">
            <h2 id="contact-title" className="t-title">
              Let's build something together.
            </h2>
            <p className="t-secondary cta-card__lead">
              Have a project, an opportunity or just a question in mind? Send a message and I will get back to you.
            </p>
            <ul className="contact">
              {contact.map((c) => (
                <li key={c.id}>
                  <a
                    className="btn btn--secondary"
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  >
                    {c.label}
                  </a>
                </li>
              ))}
              <li>
                <a className="btn btn--secondary" href={RESUME_URL} download="resume.pdf">
                  Download resume
                </a>
              </li>
            </ul>
            <p>
              <a className="link" href="#phone" onClick={focusPhone}>
                Back to the phone
              </a>
            </p>
          </div>
          <ContactForm to={EMAIL} />
        </div>
      </section>
    </section>
  );
}
