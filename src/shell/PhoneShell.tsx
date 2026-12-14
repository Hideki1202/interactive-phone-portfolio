import { useEffect, type ReactNode } from 'react';
import { useAppStore } from '../state/appStore';
import { useNavigation } from '../state/navigation';
import { CursorBall } from './CursorBall';
import { Dock } from './Dock';
import { Gestures } from './Gestures';
import { NoticeBanner } from './notices';
import { StatusBar } from './StatusBar';
import { Wallpaper } from './Wallpaper';

interface PhoneShellProps {
  children: ReactNode;
}

/**
 * Moldura do smartphone: wallpaper, barra de status, área de conteúdo,
 * dock (só na home), gestos de navegação e bolinha que segue o ponteiro.
 * A exibição da moldura (desktop x mobile) é tratada em shell.css.
 */
export function PhoneShell({ children }: PhoneShellProps) {
  const { state } = useAppStore();
  const nav = useNavigation();
  const { motion, activeApp } = state;
  // Apps de fundo escuro pedem barra de status e indicador claros.
  const darkApp =
    activeApp === 'music' ||
    (activeApp === 'projtok' && !state.projtokComments) ||
    (activeApp === 'instame' && !!state.instameView?.startsWith('h:'));

  // Teclado: Escape volta um passo, como o gesto lateral.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') nav.goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nav]);

  return (
    <div className="phone">
      <div className="phone__screen" data-bar={darkApp ? 'light' : undefined}>
        <Wallpaper />
        <div className="phone__island" aria-hidden="true">
          <span className="phone__camera" />
        </div>
        <StatusBar />
        <div
          className="screen-content"
          data-phase={motion?.phase}
          data-kind={motion?.kind}
        >
          {children}
        </div>
        {activeApp === null && <Dock />}
        <NoticeBanner />
        <Gestures />
        <CursorBall />
      </div>
    </div>
  );
}
