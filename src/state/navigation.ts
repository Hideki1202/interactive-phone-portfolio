import { useMemo } from 'react';
import { backAction, useAppStore, type AppAction, type MotionKind } from './appStore';
import type { AppId } from './apps';

/** Duração da saída e da entrada; precisam bater com shell.css. */
export const EXIT_MS = 180;
export const ENTER_MS = 260;

/** Evita iniciar uma navegação enquanto outra ainda está animando. */
let busy = false;

/**
 * Navegação animada: a tela atual sai, o estado muda no meio e a nova tela entra.
 * `build` é chamada no meio da animação, com o estado mais recente.
 */
export function useNavigation() {
  const { dispatch, getState } = useAppStore();

  return useMemo(() => {
    const run = (kind: MotionKind, build: () => AppAction | null) => {
      if (busy) return;
      if (!build()) return;
      busy = true;
      dispatch({ type: 'setMotion', motion: { kind, phase: 'exit' } });
      window.setTimeout(() => {
        const action = build();
        if (action) dispatch(action);
        dispatch({ type: 'setMotion', motion: { kind, phase: 'enter' } });
        window.setTimeout(() => {
          dispatch({ type: 'setMotion', motion: null });
          busy = false;
        }, ENTER_MS);
      }, EXIT_MS);
    };

    return {
      /** Abre um app a partir da home (zoom). */
      openApp: (id: AppId) => run('open', () => (getState().activeApp ? null : { type: 'open', id })),
      /** Volta para a home (gesto de arrastar para cima). */
      goHome: () => run('home', () => (getState().activeApp ? { type: 'home' } : null)),
      /** Volta um passo (gesto lateral). */
      goBack: () => run('back', () => backAction(getState())),
      /** Entra em uma sub-tela do mesmo app, deslizando. */
      openNote: (id: string) => run('push', () => ({ type: 'openNote', id })),
      openLocation: (location: string) =>
        run('push', () => ({ type: 'setFilesLocation', location })),
      /** Abre a conversa de uma skill no TechZap. */
      openSkill: (id: string) => run('push', () => ({ type: 'setTechzapSkill', id })),
      /** Abre um destaque ('h:<id>') ou post ('p:<id>') no InstaMe. */
      /** Abre a seção de comentários de um projeto no ProjTok. */
      openComments: (id: string) => run('push', () => ({ type: 'setProjtokComments', id })),
      /** Troca para outro app estando dentro de um app (ex.: perfil do autor). */
      switchApp: (id: AppId) =>
        run('open', () => (getState().activeApp === id ? null : { type: 'open', id })),
      openInstaView: (view: string) => run('push', () => ({ type: 'setInstameView', view })),
    };
  }, [dispatch, getState]);
}
