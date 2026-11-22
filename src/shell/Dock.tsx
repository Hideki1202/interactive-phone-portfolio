import { INSTALLED_APPS } from '../state/apps';
import { useNavigation } from '../state/navigation';
import { AppGlyph } from './AppIcons';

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
          <AppGlyph id={app.id} size={30} />
        </button>
      ))}
    </nav>
  );
}
