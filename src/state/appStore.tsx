import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from 'react';
import { INSTALLED_APPS, type AppId } from './apps';

/** Estado por app preservado ao sair e voltar à home. */
export interface PerAppState {
  /** Contador de placeholder; será substituído pelo estado real de cada app. */
  counter: number;
}

/** Tipo de transição entre telas, usado para escolher a animação. */
export type MotionKind = 'open' | 'home' | 'push' | 'back';

export interface MotionState {
  kind: MotionKind;
  /** exit: tela atual saindo; enter: nova tela entrando. */
  phase: 'exit' | 'enter';
}

export interface AppStoreState {
  activeApp: AppId | null;
  appState: Record<AppId, PerAppState>;
  /** Local aberto no app Files (null = tela Browse). Preservado ao ir ao Notes e voltar. */
  filesLocation: string | null;
  /** Id da nota aberta no app Notes. */
  activeNote: string | null;
  /** Transição em andamento (null quando parado). */
  motion: MotionState | null;
}

export type AppAction =
  | { type: 'open'; id: AppId }
  | { type: 'home' }
  | { type: 'increment'; id: AppId }
  | { type: 'setFilesLocation'; location: string | null }
  | { type: 'openNote'; id: string }
  | { type: 'closeNote' }
  | { type: 'setMotion'; motion: MotionState | null };

const initialAppState = Object.fromEntries(
  INSTALLED_APPS.map((app) => [app.id, { counter: 0 }]),
) as Record<AppId, PerAppState>;

export const initialAppStore: AppStoreState = {
  activeApp: null,
  appState: initialAppState,
  filesLocation: null,
  activeNote: null,
  motion: null,
};

export function appReducer(state: AppStoreState, action: AppAction): AppStoreState {
  switch (action.type) {
    case 'open':
      return { ...state, activeApp: action.id };
    case 'home':
      return { ...state, activeApp: null };
    case 'increment': {
      const current = state.appState[action.id];
      return {
        ...state,
        appState: {
          ...state.appState,
          [action.id]: { ...current, counter: current.counter + 1 },
        },
      };
    }
    case 'setFilesLocation':
      return { ...state, filesLocation: action.location };
    case 'openNote':
      return { ...state, activeApp: 'notes', activeNote: action.id };
    case 'closeNote':
      return { ...state, activeApp: 'files', activeNote: null };
    case 'setMotion':
      return { ...state, motion: action.motion };
    default:
      return state;
  }
}

/**
 * Ação de "voltar um passo": Notes -> Files, lista de arquivos -> Browse,
 * qualquer outro app -> home. Na home não há para onde voltar (null).
 */
export function backAction(state: AppStoreState): AppAction | null {
  if (state.activeApp === 'notes') return { type: 'closeNote' };
  if (state.activeApp === 'files' && state.filesLocation) {
    return { type: 'setFilesLocation', location: null };
  }
  if (state.activeApp) return { type: 'home' };
  return null;
}

interface AppStoreContextValue {
  state: AppStoreState;
  dispatch: Dispatch<AppAction>;
  /** Estado mais recente, para ler dentro de timers sem closures velhas. */
  getState: () => AppStoreState;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialAppStore);
  const latest = useRef(state);
  latest.current = state;
  const getState = useCallback(() => latest.current, []);

  return (
    <AppStoreContext.Provider value={{ state, dispatch, getState }}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error('useAppStore deve ser usado dentro de AppStoreProvider');
  }
  return ctx;
}
