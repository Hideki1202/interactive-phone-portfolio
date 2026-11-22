import type { ReactNode } from 'react';
import { Dock } from './Dock';
import { StatusBar } from './StatusBar';
import { Wallpaper } from './Wallpaper';
import { CursorBall } from './CursorBall';

interface PhoneShellProps {
  children: ReactNode;
  onContactsClick?: () => void;
}

/**
 * Moldura do smartphone: wallpaper, barra de status, área de conteúdo,
 * dock fixo e bolinha que segue o ponteiro (só com ponteiro fino).
 * A exibição da moldura (desktop x mobile) é tratada em shell.css.
 */
export function PhoneShell({ children, onContactsClick }: PhoneShellProps) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <Wallpaper />
        <StatusBar />
        <div className="screen-content">{children}</div>
        <CursorBall />
      </div>
      <Dock onContactsClick={onContactsClick} />
    </div>
  );
}
