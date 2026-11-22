import { useEffect, useRef, useState } from 'react';
import type { ProjectVideo as ProjectVideoData } from '../../content/projects';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(REDUCED_MOTION).matches;
}

interface ProjectVideoProps {
  video: ProjectVideoData;
  title: string;
  /** Só o card visível toca. */
  active: boolean;
  muted: boolean;
  /** Chamado quando o arquivo não carrega, para o card voltar ao fundo em gradiente. */
  onError: () => void;
}

/**
 * Vídeo de demonstração de um projeto: toca em loop só quando o card está visível,
 * começa mudo, e um toque pausa ou retoma. Com movimento reduzido não toca sozinho.
 */
export function ProjectVideo({ video, title, active, muted, onError }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [wantPlay, setWantPlay] = useState(() => !prefersReducedMotion());

  // Ao sair do card, volta ao início e restaura o comportamento padrão.
  useEffect(() => {
    if (!active) setWantPlay(!prefersReducedMotion());
  }, [active]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active && wantPlay) {
      el.play().catch(() => setWantPlay(false));
    } else {
      el.pause();
      if (!active) el.currentTime = 0;
    }
  }, [active, wantPlay]);

  const paused = !(active && wantPlay);

  return (
    <>
      <video
        ref={ref}
        className="pt-video"
        src={video.src}
        poster={video.poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={`Demo video of ${title}`}
        onError={onError}
      />
      <button
        type="button"
        className="pt-tap"
        aria-label={paused ? `Play video of ${title}` : `Pause video of ${title}`}
        onClick={() => setWantPlay((w) => !w)}
      >
        {paused && active && (
          <span className="pt-tap__icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>
        )}
      </button>
    </>
  );
}
