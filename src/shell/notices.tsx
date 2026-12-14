import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { INSTALLED_APPS, type AppId } from '../state/apps';
import { useNavigation } from '../state/navigation';
import { AppGlyph } from './AppIcons';

/** Tempo que cada notificação fica na tela do celular. */
const NOTICE_MS = 5000;

/** Notificação que desce do topo do celular. Com `app`, um toque abre esse app. */
export interface Notice {
  app: AppId | null;
  title: string;
  text: string;
}

interface QueuedNotice extends Notice {
  key: number;
}

interface NoticesApi {
  /** Notificação visível agora (a primeira da fila). */
  current: QueuedNotice | null;
  /** Coloca notificações no fim da fila. */
  enqueue: (list: Notice[]) => void;
  /** Troca a fila inteira por esta notificação (usado quando o celular acompanha a rolagem). */
  show: (notice: Notice) => void;
  dismiss: () => void;
}

const noop = () => {};
const NoticesContext = createContext<NoticesApi>({ current: null, enqueue: noop, show: noop, dismiss: noop });

let nextKey = 0;
const withKey = (n: Notice): QueuedNotice => ({ ...n, key: ++nextKey });

/** Fila de notificações do celular. Fica em volta do aparelho e de quem envia as notificações. */
export function NoticesProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<QueuedNotice[]>([]);
  const current = queue[0] ?? null;

  const enqueue = useCallback((list: Notice[]) => setQueue((q) => [...q, ...list.map(withKey)]), []);
  const show = useCallback((notice: Notice) => setQueue([withKey(notice)]), []);
  const dismiss = useCallback(() => setQueue((q) => q.slice(1)), []);

  // Cada notificação sai sozinha depois de alguns segundos e dá lugar à próxima.
  useEffect(() => {
    if (!current) return;
    const id = window.setTimeout(() => setQueue((q) => (q[0]?.key === current.key ? q.slice(1) : q)), NOTICE_MS);
    return () => window.clearTimeout(id);
  }, [current]);

  const api = useMemo(() => ({ current, enqueue, show, dismiss }), [current, enqueue, show, dismiss]);
  return <NoticesContext.Provider value={api}>{children}</NoticesContext.Provider>;
}

export function useNotices(): NoticesApi {
  return useContext(NoticesContext);
}

/** Banner no topo da tela do celular, no estilo das notificações de um aparelho de verdade. */
export function NoticeBanner() {
  const { current, dismiss } = useNotices();
  const nav = useNavigation();
  if (!current) return null;

  const app = current.app ? INSTALLED_APPS.find((a) => a.id === current.app) : undefined;
  const open = () => {
    if (current.app) nav.switchApp(current.app);
    dismiss();
  };

  return (
    <div className="notice" role="status" aria-live="polite">
      <button key={current.key} type="button" className="notice__card" onClick={open}>
        <span className="notice__icon" style={{ background: app?.color ?? 'var(--focus-ring)' }} aria-hidden="true">
          {app ? <AppGlyph id={app.id} size={18} /> : 'i'}
        </span>
        <span className="notice__body">
          <span className="notice__title">{current.title}</span>
          <span className="notice__text">{current.text}</span>
        </span>
        <span className="notice__when" aria-hidden="true">
          now
        </span>
      </button>
    </div>
  );
}
