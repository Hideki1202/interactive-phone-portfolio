import { useState, type CSSProperties, type ReactNode } from 'react';
import type { Photo } from '../content/media';

interface PhotoFillProps {
  photo?: Photo;
  /** Classe da imagem; normalmente ela cobre o espaço com `object-fit: cover`. */
  className: string;
  /** Mostrado quando não há foto ou o arquivo falha ao carregar (iniciais, letra, gradiente). */
  fallback: ReactNode;
  eager?: boolean;
  /** Imagem puramente decorativa (o nome já aparece em texto ao lado). */
  decorative?: boolean;
}

/** Foto que preenche um espaço, com conteúdo reserva se faltar ou falhar. */
export function PhotoFill({ photo, className, fallback, eager = false, decorative = false }: PhotoFillProps) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return <>{fallback}</>;
  return (
    <img
      className={className}
      src={photo.src}
      alt={decorative ? '' : photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

interface AvatarProps {
  photo?: Photo;
  initials: string;
  className: string;
  style?: CSSProperties;
  eager?: boolean;
}

/**
 * Avatar redondo: mostra a foto quando existe; senão, as iniciais. O círculo é decorativo,
 * pois o nome da pessoa sempre aparece em texto ao lado.
 */
export function Avatar({ photo, initials, className, style, eager }: AvatarProps) {
  return (
    <span className={className} style={style} aria-hidden="true">
      <PhotoFill photo={photo} className="avatar-img" fallback={initials} eager={eager} decorative />
    </span>
  );
}
