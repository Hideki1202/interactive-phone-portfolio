import { INSTALLED_APPS, type AppId } from '../state/apps';

interface HomeScreenProps {
  onOpenApp: (id: AppId) => void;
}

export function HomeScreen({ onOpenApp }: HomeScreenProps) {
  return (
    <ul className="home-grid" aria-label="Aplicativos">
      {INSTALLED_APPS.filter((app) => app.placement === 'home').map((app) => (
        <li key={app.id}>
          <button
            type="button"
            className="app-icon"
            aria-label={`Abrir ${app.label}`}
            onClick={() => onOpenApp(app.id)}
          >
            <span className="app-icon__tile" style={{ background: app.color }} aria-hidden="true">
              {app.label.charAt(0)}
            </span>
            <span className="app-icon__label">{app.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
