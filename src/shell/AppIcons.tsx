import type { ReactNode } from 'react';
import type { AppId } from '../state/apps';

const PHONE_PATH =
  'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z';

/** Nota musical simples (haste, bandeira e cabeça), desenhada em uma cor. */
function Note({ color }: { color: string }) {
  return (
    <g stroke={color} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.2 4v11" />
      <path d="M14.2 4c.5 2.7 2.4 4.4 5.2 4.6" />
      <circle cx="10.8" cy="16.2" r="3.4" fill={color} stroke="none" />
    </g>
  );
}

/** Glifos próprios dos apps, sem logotipos de terceiros. */
const GLYPHS: Partial<Record<AppId, ReactNode>> = {
  // Telefone
  contacts: <path d={PHONE_PATH} fill="#ffffff" />,
  // Navegador: bússola com agulha vermelha e branca
  browser: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="#ffffff" strokeWidth="1.8" />
      <polygon points="15.8,8.2 13.3,13.3 10.7,10.7" fill="#ff5a5f" />
      <polygon points="8.2,15.8 10.7,10.7 13.3,13.3" fill="#ffffff" />
    </>
  ),
  // Mensagens: balão retangular com cantos arredondados
  messages: (
    <path
      d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"
      fill="#ffffff"
    />
  ),
  // Música (estilo de player de streaming): círculo verde com três ondas pretas
  music: (
    <>
      <circle cx="12" cy="12" r="10" fill="#1fd15a" />
      <g fill="none" stroke="#0b0b0d" strokeLinecap="round">
        <path d="M6.2 9.3Q12 7.3 17.8 10.2" strokeWidth="2" />
        <path d="M7 12.5Q12 10.9 17 13.1" strokeWidth="1.7" />
        <path d="M7.9 15.3Q12 14.1 16.1 15.9" strokeWidth="1.4" />
      </g>
    </>
  ),
  // TechZap: balão redondo com cauda e um fone dentro
  techzap: (
    <>
      <path
        d="M12 2.8a8.8 8.8 0 0 0-7.5 13.4L3 21.2l5.2-1.4A8.8 8.8 0 1 0 12 2.8Z"
        fill="#ffffff"
      />
      <path d={PHONE_PATH} fill="#1fa85a" transform="translate(7.1 6.3) scale(0.4)" />
    </>
  ),
  // ProjTok: nota musical com sombras ciano e rosa deslocadas
  projtok: (
    <>
      <g transform="translate(-0.9 -0.6)">
        <Note color="#25f4ee" />
      </g>
      <g transform="translate(0.9 0.6)">
        <Note color="#fe2c55" />
      </g>
      <Note color="#ffffff" />
    </>
  ),
  // InstaMe: câmera (quadrado arredondado, lente e ponto)
  instame: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="#ffffff" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="#ffffff" strokeWidth="1.9" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="#ffffff" />
    </>
  ),
  // Files: pasta
  files: (
    <path
      d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z"
      fill="#ffffff"
    />
  ),
};

/** Ícone de um app (glifo sobre fundo transparente; o fundo vem de `AppDefinition.color`). */
export function AppGlyph({ id, size = 28 }: { id: AppId; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {GLYPHS[id]}
    </svg>
  );
}
