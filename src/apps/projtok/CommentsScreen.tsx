import { EMAIL_HREF, PROFILE } from '../../content/contact';
import type { Project } from '../../content/projects';
import { Avatar } from '../../components/photos';
import { useNavigation } from '../../state/navigation';

/** Seção de comentários de um projeto: os textos longos do autor, como comentários fixados. */
export function CommentsScreen({ project }: { project: Project }) {
  const nav = useNavigation();
  const comments = project.comments ?? [];
  const mail = `${EMAIL_HREF}&body=${encodeURIComponent(`About "${project.title}": `)}`;

  return (
    <div className="app-full projtok-comments">
      <div className="pc-bar">
        <button type="button" className="pc-back" onClick={nav.goBack} aria-label="Back to projects">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
        </button>
        <h1 className="pc-title">
          {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
        </h1>
        <span />
      </div>

      <p className="pc-project">{project.title}</p>

      <ul className="pc-list">
        {comments.map((comment, index) => (
          <li key={comment.title} className="pc-item">
            <Avatar photo={PROFILE.photo} initials={PROFILE.initials} className="pc-avatar" />
            <div className="pc-body">
              <div className="pc-meta">
                <strong>{PROFILE.name}</strong>
                <span className="pc-badge">Author</span>
                {index === 0 && <span className="pc-pinned">Pinned</span>}
              </div>
              <p className="pc-text">
                <strong>{comment.title}.</strong> {comment.text}
              </p>
              {comment.links && comment.links.length > 0 && (
                <ul className="pc-links">
                  {comment.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
        {comments.length === 0 && <li className="files-empty">No comments yet</li>}
      </ul>

      <a className="pc-compose" href={mail}>
        Want to talk about this project? Message me
      </a>
    </div>
  );
}
