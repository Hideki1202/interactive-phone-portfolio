import type { ReactNode } from 'react';
import { Dock } from './Dock';
import { StatusBar } from './StatusBar';

interface PhoneShellProps {
  children: ReactNode;
  onContactsClick?: () => void;
}

/**
 * Moldura do smartphone: barra de status, área de conteúdo e dock fixo.
 * A exibição da moldura (desktop x mobile) é tratada na etapa 7.
 */
export function PhoneShell({ children, onContactsClick }: PhoneShellProps) {
  return (
    <div className="phone">
      <StatusBar />
      <div className="phone__screen">{children}</div>
      <Dock onContactsClick={onContactsClick} />
    </div>
  );
}
