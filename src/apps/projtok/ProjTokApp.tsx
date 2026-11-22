import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../../content/projects';
import { useAppStore } from '../../state/appStore';
import { useNavigation } from '../../state/navigation';
import { CommentsScreen } from './CommentsScreen';
import { ProjectGallery } from './ProjectGallery';
import { ProjectRail } from './ProjectRail';
import { useStoredIds } from './storedIds';

const externalProps = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** App ProjTok: feed de projetos ou, se aberta, a seção de comentários de um projeto. */
export function ProjTokApp() {
  const { state } = useAppStore();
  const project = PROJECTS.find((p) => p.id === state.projtokComments);
  return project ? <CommentsScreen project={project} /> : <ProjTokFeed />;
}

/** Feed vertical de projetos com snap scroll. */
function ProjTokFeed() {
  const { state, dispatch } = useAppStore();
  const nav = useNavigation();
  const feed = useRef<HTMLDivElement>(null);
  const active = state.projtokIndex;
  const likes = useStoredIds('phone-portfolio:projtok:liked');
  const saves = useStoredIds('phone-portfolio:projtok:saved');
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

            <ProjectRail
              project={project}
              liked={likes.ids.includes(project.id)}
              saved={saves.ids.includes(project.id)}
              onProfile={() => nav.switchApp('contacts')}
              onLike={() => likes.toggle(project.id)}
              onComments={() => nav.openComments(project.id)}
              onSave={() => saves.toggle(project.id)}
            />

            <div className="pt-caption">
              <h2>{project.title}</h2>
              <p className="pt-desc">{project.problem}</p>
              {project.comments && project.comments.length > 0 && (
                <button type="button" className="pt-more" onClick={() => nav.openComments(project.id)}>
                  Read more
                </button>
              )}
              <ul className="pt-tags" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
              {(project.repoUrl || project.liveUrl) && (
                <div className="pt-links">
                  {project.repoUrl && (
                    <a href={project.repoUrl} {...externalProps} aria-label={`Source code of ${project.title}`}>
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} {...externalProps} aria-label={`Live demo of ${project.title}`}>
                      Live
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}
