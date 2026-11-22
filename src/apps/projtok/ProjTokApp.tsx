import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../../content/projects';
import { useAppStore } from '../../state/appStore';
import { useNavigation } from '../../state/navigation';
import { ProjectGallery } from './ProjectGallery';

const railIcon = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** App ProjTok: feed vertical de projetos com snap scroll. */
export function ProjTokApp() {
  const { state, dispatch } = useAppStore();
  const nav = useNavigation();
  const feed = useRef<HTMLDivElement>(null);
  const active = state.projtokIndex;
  // Projetos cujas imagens falharam por completo voltam ao fundo em gradiente.
  const [noImages, setNoImages] = useState<ReadonlySet<string>>(new Set());
  const markNoImages = useCallback((id: string) => setNoImages((set) => new Set(set).add(id)), []);

  // Restaura a posição do feed ao reabrir o app.
  useEffect(() => {
    const el = feed.current;
    if (el) el.scrollTop = active * el.clientHeight;
    // Só na montagem: depois disso o observer mantém o índice atualizado.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Descobre qual card está visível para atualizar o índice e a animação.
  useEffect(() => {
    const el = feed.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            dispatch({ type: 'setProjtokIndex', index });
          }
        }
      },
      { root: el, threshold: [0.6] },
    );
    el.querySelectorAll('.pt-card').forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [dispatch]);

  return (
    <div className="app-full projtok-app">
      <header className="pt-top">
        <button type="button" className="pt-back" onClick={nav.goBack}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Home
        </button>
        <span className="pt-count" aria-live="polite">
          {active + 1} / {PROJECTS.length}
        </span>
      </header>

      <div className="pt-feed" ref={feed} tabIndex={0} aria-label="Projects feed">
        {PROJECTS.map((project, index) => {
          const images = project.images && project.images.length > 0 && !noImages.has(project.id) ? project.images : null;
          return (
          <article
            key={project.id}
            className={`pt-card${index === active ? ' pt-card--active' : ''}${images ? ' pt-card--image' : ''}`}
            data-index={index}
            style={{ background: project.gradient }}
          >
            {images ? (
              <ProjectGallery
                images={images}
                active={index === active}
                eager={index === 0}
                onEmpty={() => markNoImages(project.id)}
              />
            ) : (
              <div className="pt-demo" aria-hidden="true">
                <span className="pt-demo__orb pt-demo__orb--a" />
                <span className="pt-demo__orb pt-demo__orb--b" />
                <span className="pt-demo__orb pt-demo__orb--c" />
              </div>
            )}

            <div className="pt-rail">
              {project.repoUrl && (
                <a className="pt-rail__btn" href={project.repoUrl} {...externalProps} aria-label={`Source code of ${project.title}`}>
                  <svg {...railIcon}>
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />
                  </svg>
                  <span>Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a className="pt-rail__btn" href={project.liveUrl} {...externalProps} aria-label={`Live demo of ${project.title}`}>
                  <svg {...railIcon}>
                    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                  </svg>
                  <span>Live</span>
                </a>
              )}
            </div>

            <div className="pt-caption">
              <h2>{project.title}</h2>
              <p>{project.problem}</p>
              <ul className="pt-tags" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
