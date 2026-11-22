import { useCallback, useState, type ReactNode } from 'react';
import { HIGHLIGHTS, INSTA_PROFILE, POSTS, type Highlight, type Post } from '../../content/instagram';
import type { Photo } from '../../content/media';
import { PROJECTS } from '../../content/projects';
import { SKILLS } from '../../content/skills';
import { useAppStore } from '../../state/appStore';
import { useNavigation } from '../../state/navigation';
import { ProjectGallery } from '../projtok/ProjectGallery';

const chevron = (
  <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 1L2 8l6 7" />
  </svg>
);

/** Foto que cobre o espaço; se o arquivo falhar, mostra o conteúdo reserva (iniciais, gradiente). */
function CoverPhoto({ photo, className, fallback, eager = false }: { photo?: Photo; className: string; fallback: ReactNode; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return <>{fallback}</>;
  return (
    <img
      className={className}
      src={photo.src}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

function Profile() {
  const nav = useNavigation();
  const initials = INSTA_PROFILE.name
    .split(' ')
    .map((w) => w.charAt(0))
    .join('');

  return (
    <div className="im-screen">
      <div className="im-nav">
        <button type="button" className="im-back" onClick={nav.goBack}>
          {chevron}
          Home
        </button>
        <span className="im-handle">{INSTA_PROFILE.handle}</span>
        <span />
      </div>

      <div className="im-top">
        <span className="im-avatar" aria-hidden="true">
          <CoverPhoto photo={INSTA_PROFILE.avatar} className="im-avatar__photo" fallback={<span>{initials}</span>} eager />
        </span>
        <dl className="im-stats">
          <div>
            <dt>Posts</dt>
            <dd>{POSTS.length}</dd>
          </div>
          <div>
            <dt>Projects</dt>
            <dd>{PROJECTS.length}</dd>
          </div>
          <div>
            <dt>Skills</dt>
            <dd>{SKILLS.length}</dd>
          </div>
        </dl>
      </div>

      <div className="im-bio">
        <strong>{INSTA_PROFILE.name}</strong>
        <span className="im-bio__role">{INSTA_PROFILE.role}</span>
        <p>{INSTA_PROFILE.bio}</p>
        <span className="im-bio__loc">{INSTA_PROFILE.location}</span>
      </div>

      <ul className="im-highlights" aria-label="Highlights">
        {HIGHLIGHTS.map((h) => (
          <li key={h.id}>
            <button type="button" className="im-highlight" onClick={() => nav.openInstaView(`h:${h.id}`)}>
              <span className="im-highlight__ring" style={{ background: h.gradient }} aria-hidden="true">
                <CoverPhoto photo={h.cover} className="im-highlight__photo" fallback={h.label.charAt(0)} />
              </span>
              <span className="im-highlight__label">{h.label}</span>
            </button>
          </li>
        ))}
      </ul>

      <ul className="im-grid" aria-label="Posts">
        {POSTS.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              className="im-tile"
              style={{ background: p.gradient }}
              aria-label={`Open post: ${p.type}`}
              onClick={() => nav.openInstaView(`p:${p.id}`)}
            >
              <CoverPhoto photo={p.images?.[0]} className="im-tile__photo" fallback={null} />
              {p.images && p.images.length > 1 && (
                <span className="im-tile__multi" role="img" aria-label={`${p.images.length} photos`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 3h12a2 2 0 0 1 2 2v12h-2V5H7Zm-3 4h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
                  </svg>
                </span>
              )}
              <span className="im-tile__type">{p.type}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PostView({ post }: { post: Post }) {
  const nav = useNavigation();
  const [noPhotos, setNoPhotos] = useState(false);
  const onEmpty = useCallback(() => setNoPhotos(true), []);
  const photos = post.images && post.images.length > 0 && !noPhotos ? post.images : null;
  return (
    <div className="im-screen">
      <div className="im-nav">
        <button type="button" className="im-back" onClick={nav.goBack}>
          {chevron}
          Posts
        </button>
        <span className="im-handle">{INSTA_PROFILE.handle}</span>
        <span />
      </div>
      {photos ? (
        <div className="im-post__photos">
          <ProjectGallery images={photos} active eager align="center" className="im-post__gallery" onEmpty={onEmpty} />
        </div>
      ) : (
        <div className="im-post__image" style={{ background: post.gradient }}>
          <span className="im-tile__type">{post.type}</span>
        </div>
      )}
      <p className="im-post__caption">
        <strong>{INSTA_PROFILE.handle}</strong> {post.caption}
      </p>
      <span className="im-post__date">{post.date}</span>
    </div>
  );
}

function Story({ highlight }: { highlight: Highlight }) {
  const nav = useNavigation();
  const [index, setIndex] = useState(0);
  const slide = highlight.slides[index];
  const [photoFailed, setPhotoFailed] = useState<ReadonlySet<number>>(new Set());
  const onPhotoEmpty = useCallback(() => setPhotoFailed((set) => new Set(set).add(index)), [index]);
  const photo = slide.image && !photoFailed.has(index) ? slide.image : null;

  const next = () => {
    if (index < highlight.slides.length - 1) setIndex(index + 1);
    else nav.goBack();
  };
  const prev = () => setIndex(Math.max(0, index - 1));

  return (
    <div className={`im-story${photo ? ' im-story--photo' : ''}`} style={{ background: highlight.gradient }}>
      {photo && (
        <ProjectGallery key={photo.src} images={[photo]} active eager align="center" className="im-story__photo" onEmpty={onPhotoEmpty} />
      )}
      <div className="im-story__bars" aria-hidden="true">
        {highlight.slides.map((s, i) => (
          <span key={s.title} className={`im-story__bar${i <= index ? ' im-story__bar--on' : ''}`} />
        ))}
      </div>
      <div className="im-story__head">
        <span>{highlight.label}</span>
        <button type="button" className="im-story__close" onClick={nav.goBack} aria-label="Close highlight">
          ×
        </button>
      </div>
      <button type="button" className="im-story__zone im-story__zone--prev" onClick={prev} aria-label="Previous" />
      <button type="button" className="im-story__zone im-story__zone--next" onClick={next} aria-label="Next" />
      <div className="im-story__content">
        <h2>{slide.title}</h2>
        <p>{slide.text}</p>
      </div>
    </div>
  );
}

/** App InstaMe: perfil, destaques, grade de publicações e visualização de post. */
export function InstaMeApp() {
  const { state } = useAppStore();
  const view = state.instameView;

  if (view?.startsWith('h:')) {
    const highlight = HIGHLIGHTS.find((h) => h.id === view.slice(2));
    if (highlight) return <div className="app-full instame-app instame-app--story"><Story key={highlight.id} highlight={highlight} /></div>;
  }

  const post = view?.startsWith('p:') ? POSTS.find((p) => p.id === view.slice(2)) : undefined;

  return <div className="app-full instame-app">{post ? <PostView post={post} /> : <Profile />}</div>;
}
