import type { ReactNode } from 'react';
import type { AppId } from '../state/apps';

const common = { width: 28, height: 28, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false } as const;

/** Glifos próprios (brancos) para os apps do dock. */
export const DOCK_ICONS: Partial<Record<AppId, ReactNode>> = {
  // Telefone
  contacts: (
    <svg {...common} fill="#ffffff">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" />
    </svg>
  ),
  // Bússola
  instame: (
    <svg {...common} fill="none" stroke="#ffffff" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.8,8.2 13.3,13.3 8.2,15.8 10.7,10.7" fill="#ffffff" stroke="none" />
    </svg>
  ),
  // Balão de mensagem
  techzap: (
    <svg {...common} fill="#ffffff">
      <path d="M5 4h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z" />
    </svg>
  ),
  // Nota musical
  projtok: (
    <svg {...common} fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 17V5l11-2v12" />
      <circle cx="6.5" cy="17.5" r="2.5" fill="#ffffff" />
      <circle cx="17.5" cy="15.5" r="2.5" fill="#ffffff" />
    </svg>
  ),
};
