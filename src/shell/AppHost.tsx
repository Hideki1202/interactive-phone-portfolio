import { BrowserApp } from '../apps/browser/BrowserApp';
import { ContactsApp } from '../apps/contacts/ContactsApp';
import { FilesApp } from '../apps/files/FilesApp';
import { InstaMeApp } from '../apps/instame/InstaMeApp';
import { MessagesApp } from '../apps/messages/MessagesApp';
import { MusicApp } from '../apps/music/MusicApp';
import { NotesApp } from '../apps/notes/NotesApp';
import { PlaceholderApp } from '../apps/PlaceholderApp';
import { ProjTokApp } from '../apps/projtok/ProjTokApp';
import { TechZapApp } from '../apps/techzap/TechZapApp';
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
  if (app.id === 'browser') return <BrowserApp />;
  if (app.id === 'messages') return <MessagesApp />;
  if (app.id === 'music') return <MusicApp />;
  if (app.id === 'files') return <FilesApp />;
  if (app.id === 'notes') return <NotesApp />;
  if (app.id === 'techzap') return <TechZapApp />;
  if (app.id === 'instame') return <InstaMeApp />;
  if (app.id === 'projtok') return <ProjTokApp />;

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
