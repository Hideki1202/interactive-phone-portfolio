import { INSTALLED_APPS } from '../state/apps';
import { useNavigation } from '../state/navigation';
import { DOCK_ICONS } from './DockIcons';

const DOCK_APPS = INSTALLED_APPS.filter((app) => app.placement === 'dock');

/** Dock com os quatro apps de acesso rápido; aparece só na tela inicial. */
export function Dock() {
  const nav = useNavigation();

  return (
    <nav className="dock" aria-label="Quick access">
      {DOCK_APPS.map((app) => (
        <button
          key={app.id}
          type="button"
          className="dock__button"
          style={{ background: app.color }}
          aria-label={`Open ${app.label}`}
          onClick={() => nav.openApp(app.id)}
        >
          {DOCK_ICONS[app.id]}
        </button>
      ))}
    </nav>
  );
}
