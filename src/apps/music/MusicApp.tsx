import { useState } from 'react';
import { PLAYLIST, TRACKS } from '../../content/music';
import { PhotoFill } from '../../components/photos';
import { useNavigation } from '../../state/navigation';

/** App Music: prévia visual de uma playlist (sem áudio), com play/pausa e barra de progresso. */
export function MusicApp() {
  const nav = useNavigation();
  const [current, setCurrent] = useState(TRACKS[0].id);
  const [playing, setPlaying] = useState(false);
  const track = TRACKS.find((t) => t.id === current) ?? TRACKS[0];

  const choose = (id: string) => {
    setCurrent(id);
    setPlaying(true);
  };

  return (
    <div className="app-full music-app">
      <div className="mu-nav">
        <button type="button" className="mu-back" onClick={nav.goBack}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Home
        </button>
      </div>

      <div className="mu-cover" style={{ background: PLAYLIST.gradient }} aria-hidden="true">
        <PhotoFill photo={PLAYLIST.cover} className="avatar-img mu-cover__img" fallback={null} eager decorative />
      </div>
      <h1 className="mu-title">{PLAYLIST.title}</h1>
      <p className="mu-sub">{PLAYLIST.subtitle}</p>

      <div className="mu-player">
        <div className="mu-player__info">
          <strong>{track.title}</strong>
          <span>{track.artist}</span>
        </div>
        <button
          type="button"
          className="mu-play"
          aria-label={playing ? 'Pause' : 'Play'}
          aria-pressed={playing}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          )}
        </button>
      </div>
      <div className="mu-progress" aria-hidden="true">
        <span
          key={`${track.id}-${playing}`}
          className={`mu-progress__bar${playing ? ' mu-progress__bar--run' : ''}`}
        />
      </div>

      <ul className="mu-list">
        {TRACKS.map((t, i) => (
          <li key={t.id}>
            <button
              type="button"
              className={`mu-track${t.id === current ? ' mu-track--on' : ''}`}
              onClick={() => choose(t.id)}
            >
              <span className="mu-track__n">{i + 1}</span>
              <span className="mu-track__text">
                <span className="mu-track__title">{t.title}</span>
                <span className="mu-track__artist">{t.artist}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mu-note">
        Visual preview, no audio here.{' '}
        <a className="mu-open" href={track.url} target="_blank" rel="noreferrer noopener">
          Open “{track.title}” in Spotify
        </a>
      </p>
    </div>
  );
}
