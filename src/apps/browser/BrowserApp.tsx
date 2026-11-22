import { GITHUB_URL, LINKEDIN_URL, REPO_URL } from '../../content/contact';
import { PhotoFill } from '../../components/photos';
import type { Photo } from '../../content/media';
import { useNavigation } from '../../state/navigation';

const RESUME_URL = `${import.meta.env.BASE_URL}cv/resume.pdf`;

/** `photo` é opcional: um logo ou imagem do site; sem ela aparece a inicial sobre o gradiente. */
const FAVORITES: { label: string; url: string; gradient: string; photo?: Photo }[] = [
  { label: 'LinkedIn', url: LINKEDIN_URL, gradient: 'linear-gradient(135deg, #5b8fe0, #2a56c4)' },
  { label: 'GitHub', url: GITHUB_URL, gradient: 'linear-gradient(135deg, #4b4b57, #16161b)' },
  { label: 'This project', url: REPO_URL, gradient: 'linear-gradient(135deg, #2fb59a, #1f8a5b)' },
  { label: 'Resume', url: RESUME_URL, gradient: 'linear-gradient(135deg, #f08a24, #d9467a)' },
];

/** App Browser: página inicial com favoritos que levam aos meus perfis e ao currículo. */
export function BrowserApp() {
  const nav = useNavigation();

  return (
    <div className="app-full browser-app">
      <div className="bw-nav">
        <button type="button" className="bw-back" onClick={nav.goBack}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Home
        </button>
      </div>

      <div className="bw-address" role="note">
        Start Page
      </div>

      <h1 className="bw-title">Favorites</h1>
      <ul className="bw-grid">
        {FAVORITES.map((fav) => (
          <li key={fav.label}>
            <a className="bw-fav" href={fav.url} target="_blank" rel="noopener noreferrer">
              <span className="bw-fav__tile" style={{ background: fav.gradient }} aria-hidden="true">
                <PhotoFill photo={fav.photo} className="avatar-img" fallback={fav.label.charAt(0)} decorative />
              </span>
              <span className="bw-fav__label">{fav.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
