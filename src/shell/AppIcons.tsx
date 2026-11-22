import type { ReactNode } from 'react';
import type { AppId } from '../state/apps';

const PHONE_PATH =
  'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z';

/** Lâmpada de contorno, desenhada em uma cor. */
function Bulb({ color }: { color: string }) {
  return (
    <g stroke={color} fill="none" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.2a5.8 5.8 0 0 0-3.4 10.5c.6.5 1 1.2 1 2v.6h4.8v-.6c0-.8.4-1.5 1-2A5.8 5.8 0 0 0 12 3.2Z" />
      <path d="M9.9 19h4.2" />
      <path d="M10.7 21.2h2.6" />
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
  // TechZap: camadas empilhadas
  techzap: (
    <>
      <path d="M12 3 2.8 8 12 13l9.2-5Z" fill="#ffffff" />
      <path d="M2.8 12 12 17l9.2-5" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.8 16 12 21l9.2-5" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // ProjTok: lâmpada com sombras ciano e rosa deslocadas
  projtok: (
    <>
      <g transform="translate(-0.9 -0.6)">
        <Bulb color="#25f4ee" />
      </g>
      <g transform="translate(0.9 0.6)">
        <Bulb color="#fe2c55" />
      </g>
      <Bulb color="#ffffff" />
    </>
  ),
  // InstaMe: usuário (cabeça e ombros)
  instame: (
    <>
      <circle cx="12" cy="8" r="4" fill="#ffffff" />
      <path d="M4.2 21a7.8 7.8 0 0 1 15.6 0Z" fill="#ffffff" />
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
