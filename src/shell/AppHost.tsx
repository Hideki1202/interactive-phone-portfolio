import { ContactsApp } from '../apps/contacts/ContactsApp';
import { FilesApp } from '../apps/files/FilesApp';
import { NotesApp } from '../apps/notes/NotesApp';
import { PlaceholderApp } from '../apps/PlaceholderApp';
import { useAppStore } from '../state/appStore';
import { INSTALLED_APPS } from '../state/apps';
import { useNavigation } from '../state/navigation';

/** Renderiza o app ativo. Files e Notes têm tela cheia própria; os demais usam a barra genérica. */
export function AppHost() {
  const { state } = useAppStore();
  const nav = useNavigation();
  const app = INSTALLED_APPS.find((a) => a.id === state.activeApp);
  if (!app) return null;

  if (app.id === 'contacts') return <ContactsApp />;
  if (app.id === 'files') return <FilesApp />;
  if (app.id === 'notes') return <NotesApp />;

  return (
    <div className="app-host">
      <header className="app-host__bar">
        <button type="button" onClick={nav.goBack} aria-label="Back">
          ‹ Back
        </button>
        <span>{app.label}</span>
      </header>
      <div className="app-host__content">
        <PlaceholderApp id={app.id} label={app.label} />
      </div>
    </div>
  );
}
