import type { CSSProperties } from 'react';
import type { Project } from '../content/projects';
import { PROJECT_DIAGRAMS } from './diagrams';

/** Página de um projeto, aberta pelo resumo fora do celular. Todo o texto vem de content/projects.ts. */
export function ProjectPage({ project }: { project: Project | undefined }) {
  const Diagrams = project ? PROJECT_DIAGRAMS[project.id] : undefined;

  if (!project) {
    return (
      <article className="case">
        <a className="link" href="#projects">
          ← Back to projects
        </a>
        <h1 className="t-title case__title">Project not found</h1>
      </article>
    );
  }

  return (
    <article className="case" aria-labelledby="case-title">
      <a className="link" href="#projects">
        ← Back to projects
      </a>

      <header className="case__header">
        <h1 id="case-title" className="t-display case__title">
          {project.title}
        </h1>
        <p className="t-headline case__lead">{project.problem}</p>
        <ul className="tags" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="t-caption tag">
              {t}
            </li>
          ))}
        </ul>
        {(project.repoUrl || project.liveUrl) && (
          <div className="case__actions">
            {project.repoUrl && (
              <a className="btn btn--secondary" href={project.repoUrl} target="_blank" rel="noreferrer noopener">
                Source code
              </a>
            )}
            {project.liveUrl && (
              <a className="btn btn--primary" href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                Live site
              </a>
            )}
          </div>
        )}
      </header>

      {project.images && project.images.length > 0 && (
        <div className="case__images">
          {project.images.map((img, i) => (
            <figure key={img.src} className="case__tile" data-animate style={{ "--d": i } as CSSProperties}>
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      )}

      {project.comments?.map((c) => (
        <section key={c.title} className="case__section" data-animate aria-labelledby={`case-${slug(c.title)}`}>
          <h2 id={`case-${slug(c.title)}`} className="t-headline">
            {c.title}
          </h2>
          <p>{c.text}</p>
          {c.links && (
            <div className="case__links">
              {c.links.map((l) => (
                <a key={l.url} className="link" href={l.url} target="_blank" rel="noreferrer noopener">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </section>
      ))}

      {Diagrams && (
        <section className="case__diagrams" aria-labelledby="case-diagrams">
          <h2 id="case-diagrams" className="t-title">
            System diagrams
          </h2>
          <Diagrams />
        </section>
      )}
    </article>
  );
}

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
