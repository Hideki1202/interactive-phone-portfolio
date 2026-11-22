import { INSTALLED_APPS, type AppId } from '../state/apps';
import { AppGlyph } from './AppIcons';
import { CalendarWidget } from './CalendarWidget';

interface HomeScreenProps {
  onOpenApp: (id: AppId) => void;
}

export function HomeScreen({ onOpenApp }: HomeScreenProps) {
  return (
    <div className="home">
    <ul className="home-grid" aria-label="Apps">
      {INSTALLED_APPS.filter((app) => app.placement === 'home').map((app) => (
        <li key={app.id}>
          <button
            type="button"
            className="app-icon"
            aria-label={`Open ${app.label}`}
            onClick={() => onOpenApp(app.id)}
          >
            <span className="app-icon__tile" style={{ background: app.color }} aria-hidden="true">
              <AppGlyph id={app.id} size={34} />
            </span>
            <span className="app-icon__label">{app.label}</span>
          </button>
        </li>
      ))}
    </ul>
    <CalendarWidget />
    </div>
  );
}
