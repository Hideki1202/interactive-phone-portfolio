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
        <div className="phone__island" aria-hidden="true">
          <span className="phone__camera" />
        </div>
        <StatusBar />
        <div className="screen-content">{children}</div>
        <Dock onContactsClick={onContactsClick} />
        <CursorBall />
      </div>
    </div>
  );
}
