import {
  RESUME_URL,
  selectAbout,
  selectContact,
  selectExperience,
  selectProjects,
  selectSkills,
} from '../content/summary';
import { focusPhone } from './focusPhone';

/** Resumo convencional depois do celular. Todo o conteúdo vem de content/summary.ts. */
export function Summary() {
  const about = selectAbout();
  const experience = selectExperience();
  const projects = selectProjects();
  const skills = selectSkills();
  const contact = selectContact();
  // Cartões sem foto alternam entre azul, escuro e claro.
  let plain = 0;

  return (
    <section id="summary" className="summary" aria-label="Summary">
      <div className="summary__grid">
        <section className="summary__block" aria-labelledby="about-title">
          <h2 id="about-title" className="t-title">
            About
          </h2>
          <div className="about">
            {about.photo && (
              <img
                className="about__photo"
                src={about.photo.src}
                alt={about.photo.alt}
                width={160}
                height={160}
                loading="lazy"
                decoding="async"
              />
            )}
            <div>
              <h3 className="t-headline">{about.name}</h3>
              <p className="t-secondary">{about.title}</p>
              <p>{about.bio}</p>
            </div>
          </div>
        </section>

        <section className="summary__block" aria-labelledby="experience-title">
          <h2 id="experience-title" className="t-title">
            Experience
          </h2>
          <ol className="mosaic">
            {experience.map((e, i) => {
              const tone = e.image ? 'photo' : (['accent', 'dark', 'light'] as const)[plain++ % 3];
              return (
                <li key={e.id} className="tile" data-tone={tone} data-slot={i}>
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
              <li key={e.id} className="experience__item">
                <h4 className="t-headline">
                  {e.organization} · {e.role}
                </h4>
                {e.period && <p className="t-secondary">{e.period}</p>}
                <p>{e.summary}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="summary__block" aria-labelledby="projects-title">
        <h2 id="projects-title" className="t-title">
          Projects
        </h2>
        <ul className="projects">
          {projects.map((p) => (
            <li key={p.id} className="project">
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
                {p.links.length > 0 && (
                  <div className="project__links">
                    {p.links.map((l) => (
                      <a key={l.url} className="link" href={l.url} target="_blank" rel="noreferrer noopener">
                        {l.label}
                        <span className="sr-only"> for {p.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="summary__block" aria-labelledby="skills-title">
        <h2 id="skills-title" className="t-title">
          Skills
        </h2>
        <ul className="skills">
          {skills.map((s) => (
            <li key={s.id} className="skill">
              {s.symbol && (
                <img className="skill__symbol" src={s.symbol.src} alt="" width={40} height={40} loading="lazy" />
              )}
              <div>
                <h3 className="t-headline skill__name">{s.name}</h3>
                <p className="t-secondary">{s.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="summary__block" aria-labelledby="contact-title">
        <h2 id="contact-title" className="t-title">
          Contact
        </h2>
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
            <a className="btn btn--primary" href={RESUME_URL} download="resume.pdf">
              Download resume
            </a>
          </li>
        </ul>
        <p>
          <a className="link" href="#phone" onClick={focusPhone}>
            Back to the phone
          </a>
        </p>
      </section>
    </section>
  );
}
