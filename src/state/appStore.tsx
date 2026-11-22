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
  /** Categoria selecionada na lista do TechZap ('all' = todas). */
  techzapFilter: string;
  /** Skill com a conversa aberta no TechZap. */
  techzapSkill: string | null;
  /** Destaque ('h:<id>') ou post ('p:<id>') aberto no InstaMe; null = perfil. */
  instameView: string | null;
  /** Índice do projeto visível no feed do ProjTok. */
  projtokIndex: number;
  /** Projeto cuja seção de comentários está aberta no ProjTok. */
  projtokComments: string | null;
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
  | { type: 'setTechzapFilter'; filter: string }
  | { type: 'setTechzapSkill'; id: string | null }
  | { type: 'setInstameView'; view: string | null }
  | { type: 'setProjtokIndex'; index: number }
  | { type: 'setProjtokComments'; id: string | null }
  | { type: 'setMotion'; motion: MotionState | null };

const initialAppState = Object.fromEntries(
  INSTALLED_APPS.map((app) => [app.id, { counter: 0 }]),
) as Record<AppId, PerAppState>;

export const initialAppStore: AppStoreState = {
  activeApp: null,
  appState: initialAppState,
  filesLocation: null,
  activeNote: null,
  techzapFilter: 'all',
  techzapSkill: null,
  instameView: null,
  projtokIndex: 0,
  projtokComments: null,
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
    case 'setTechzapFilter':
      return { ...state, techzapFilter: action.filter };
    case 'setTechzapSkill':
      return { ...state, techzapSkill: action.id };
    case 'setInstameView':
      return { ...state, instameView: action.view };
    case 'setProjtokIndex':
      return { ...state, projtokIndex: action.index };
    case 'setProjtokComments':
      return { ...state, projtokComments: action.id };
    case 'setMotion':
      return { ...state, motion: action.motion };
    default:
      return state;
  }
}

/**
 * Ação de "voltar um passo": Notes -> Files, lista de arquivos -> Browse,
 * conversa -> lista (TechZap), destaque/post -> perfil (InstaMe),
 * comentários -> feed (ProjTok),
 * qualquer outro app -> home. Na home não há para onde voltar (null).
 */
export function backAction(state: AppStoreState): AppAction | null {
  if (state.activeApp === 'notes') return { type: 'closeNote' };
  if (state.activeApp === 'files' && state.filesLocation) {
    return { type: 'setFilesLocation', location: null };
  }
  if (state.activeApp === 'techzap' && state.techzapSkill) {
    return { type: 'setTechzapSkill', id: null };
  }
  if (state.activeApp === 'projtok' && state.projtokComments) {
    return { type: 'setProjtokComments', id: null };
  }
  if (state.activeApp === 'instame' && state.instameView) {
    return { type: 'setInstameView', view: null };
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
