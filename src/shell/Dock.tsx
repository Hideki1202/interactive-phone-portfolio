import { useAppStore } from '../state/appStore';
import { INSTALLED_APPS } from '../state/apps';
import { DOCK_ICONS } from './DockIcons';

const DOCK_APPS = INSTALLED_APPS.filter((app) => app.placement === 'dock');

/** Dock fixo com os quatro apps de acesso rápido. */
export function Dock() {
  const { state, dispatch } = useAppStore();

  return (
    <nav className="dock" aria-label="Acesso rápido">
      {DOCK_APPS.map((app) => (
        <button
          key={app.id}
          type="button"
          className="dock__button"
          style={{ background: app.color }}
          aria-label={`Abrir ${app.label}`}
          aria-current={state.activeApp === app.id ? 'page' : undefined}
          onClick={() => dispatch({ type: 'open', id: app.id })}
        >
          {DOCK_ICONS[app.id]}
        </button>
      ))}
    </nav>
  );
}
