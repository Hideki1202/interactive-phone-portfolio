/**
 * Wallpaper autoral da tela do aparelho: formas de vidro em azul e verde-água.
 * SVG próprio, sem imagens de terceiros. Usa `slice` para cobrir a tela
 * em qualquer proporção sem distorcer as formas.
 */
import { useState } from 'react';
import { WALLPAPER_PHOTO } from '../content/wallpaper';

export function Wallpaper() {
  const [photoFailed, setPhotoFailed] = useState(false);

  if (WALLPAPER_PHOTO && !photoFailed) {
    return (
      <img
        className="wallpaper wallpaper--photo"
        src={WALLPAPER_PHOTO.src}
        alt=""
        decoding="async"
        draggable={false}
        onError={() => setPhotoFailed(true)}
      />
    );
  }

  return (
    <svg
      className="wallpaper"
      viewBox="0 0 360 740"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <WallpaperArt prefix="wp" />
    </svg>
  );
}

/** Formas de vidro do papel de parede; reaproveitadas como fundo decorativo do hero. */
export function WallpaperArt({ prefix, base = true }: { prefix: string; base?: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={`${prefix}-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9f3f7" />
          <stop offset="55%" stopColor="#c9dcea" />
          <stop offset="100%" stopColor="#7fb4e6" />
        </linearGradient>
        <linearGradient id={`${prefix}-blue`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5b8fe0" />
          <stop offset="100%" stopColor="#2a56c4" />
        </linearGradient>
        <linearGradient id={`${prefix}-teal`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2fb59a" />
          <stop offset="100%" stopColor="#9ff0dc" />
        </linearGradient>
        <linearGradient id={`${prefix}-glint`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${prefix}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      {base && <rect width="360" height="740" fill={`url(#${prefix}-base)`} />}

      {/* Forma azul no canto superior esquerdo */}
      <path
        d="M-40 -20 H220 Q190 170 40 300 Q-60 380 -40 430 Z"
        fill={`url(#${prefix}-blue)`}
        filter={`url(#${prefix}-soft)`}
      />
      <path d="M-40 -20 H220 Q190 170 40 300" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Forma verde-água à direita */}
      <path
        d="M400 240 Q230 300 170 500 Q180 560 260 600 L400 640 Z"
        fill={`url(#${prefix}-teal)`}
        filter={`url(#${prefix}-soft)`}
      />
      <path d="M400 240 Q230 300 170 500" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />

      {/* Brilho sutil no topo para dar sensação de vidro */}
      <path d="M0 0 H360 V260 Q180 200 0 320 Z" fill={`url(#${prefix}-glint)`} />

      {/* Faixa azul inferior */}
      <path d="M-20 680 Q140 610 380 700 V760 H-20 Z" fill="#3f78d6" fillOpacity="0.55" filter={`url(#${prefix}-soft)`} />
    </>
  );
}
