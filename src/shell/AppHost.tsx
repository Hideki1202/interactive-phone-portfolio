import { PlaceholderApp } from '../apps/PlaceholderApp';
import { useAppStore } from '../state/appStore';
import { INSTALLED_APPS } from '../state/apps';

/** Renderiza o app ativo com barra de voltar para a home. */
export function AppHost() {
  const { state, dispatch } = useAppStore();
  const app = INSTALLED_APPS.find((a) => a.id === state.activeApp);
  if (!app) return null;

  return (
    <div className="app-host">
      <header className="app-host__bar">
        <button type="button" onClick={() => dispatch({ type: 'home' })} aria-label="Voltar para a tela inicial">
          ‹ Voltar
        </button>
        <span>{app.label}</span>
      </header>
      <div className="app-host__content">
        <PlaceholderApp id={app.id} label={app.label} />
      </div>
    </div>
  );
}
