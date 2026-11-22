import type { ReactNode } from 'react';

interface DockProps {
  onContactsClick?: () => void;
  children?: ReactNode;
}

export function Dock({ onContactsClick, children }: DockProps) {
  return (
    <nav className="dock" aria-label="Acesso rápido">
      {children}
      <button
        type="button"
        className="dock__button"
        aria-label="Contatos"
        onClick={onContactsClick}
      >
        Contatos
      </button>
    </nav>
  );
}
