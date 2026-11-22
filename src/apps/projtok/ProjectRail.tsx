import { PROFILE } from '../../content/contact';
import { Avatar } from '../../components/photos';
import type { Project } from '../../content/projects';

const icon = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

interface ProjectRailProps {
  project: Project;
  liked: boolean;
  saved: boolean;
  onProfile: () => void;
  onLike: () => void;
  onComments: () => void;
  onSave: () => void;
}

/** Coluna de ações do card: perfil do autor, curtir, comentários e salvar. */
export function ProjectRail({ project, liked, saved, onProfile, onLike, onComments, onSave }: ProjectRailProps) {
  const commentCount = project.comments?.length ?? 0;

  return (
    <div className="pt-rail">
      <button type="button" className="pt-rail__btn" aria-label={`Open ${PROFILE.name}'s profile`} onClick={onProfile}>
        <Avatar photo={PROFILE.photo} initials={PROFILE.initials} className="pt-avatar" />
      </button>

      <button
        type="button"
        className={`pt-rail__btn${liked ? ' pt-rail__btn--liked' : ''}`}
        aria-label={liked ? `Unlike ${project.title}` : `Like ${project.title}`}
        aria-pressed={liked}
        onClick={onLike}
      >
        <svg {...icon} fill={liked ? 'currentColor' : 'none'} stroke="currentColor">
          <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
        </svg>
        <span>{liked ? 'Liked' : 'Like'}</span>
      </button>

      <button
        type="button"
        className="pt-rail__btn"
        aria-label={`Open comments of ${project.title}`}
        onClick={onComments}
      >
        <svg {...icon} fill="currentColor" stroke="none">
          <path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" />
        </svg>
        <span>{commentCount}</span>
      </button>

      <button
        type="button"
        className={`pt-rail__btn${saved ? ' pt-rail__btn--saved' : ''}`}
        aria-label={saved ? `Remove ${project.title} from saved` : `Save ${project.title}`}
        aria-pressed={saved}
        onClick={onSave}
      >
        <svg {...icon} fill={saved ? 'currentColor' : 'none'} stroke="currentColor">
          <path d="M6.5 4h11a1 1 0 0 1 1 1v15.2l-6.5-4.3-6.5 4.3V5a1 1 0 0 1 1-1Z" />
        </svg>
        <span>{saved ? 'Saved' : 'Save'}</span>
      </button>
    </div>
  );
}
