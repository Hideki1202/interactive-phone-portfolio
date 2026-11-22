import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { INSTALLED_APPS, type AppId } from './apps';

/** Estado por app preservado ao sair e voltar à home. */
export interface PerAppState {
  /** Contador de placeholder; será substituído pelo estado real de cada app. */
  counter: number;
}

export interface AppStoreState {
  activeApp: AppId | null;
  appState: Record<AppId, PerAppState>;
  /** Local aberto no app Files (null = tela Browse). Preservado ao ir ao Notes e voltar. */
  filesLocation: string | null;
  /** Id da nota aberta no app Notes. */
  activeNote: string | null;
}

export type AppAction =
  | { type: 'open'; id: AppId }
  | { type: 'home' }
  | { type: 'increment'; id: AppId }
  | { type: 'setFilesLocation'; location: string | null }
  | { type: 'openNote'; id: string }
  | { type: 'closeNote' };

const initialAppState = Object.fromEntries(
  INSTALLED_APPS.map((app) => [app.id, { counter: 0 }]),
) as Record<AppId, PerAppState>;

export const initialAppStore: AppStoreState = {
  activeApp: null,
  appState: initialAppState,
  filesLocation: null,
  activeNote: null,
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
    default:
      return state;
  }
}

const AppStoreContext = createContext<{
  state: AppStoreState;
  dispatch: Dispatch<AppAction>;
} | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialAppStore);
  return (
    <AppStoreContext.Provider value={{ state, dispatch }}>{children}</AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error('useAppStore deve ser usado dentro de AppStoreProvider');
  }
  return ctx;
}
