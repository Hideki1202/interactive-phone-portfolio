import { useAppStore } from '../../state/appStore';
import { useNavigation } from '../../state/navigation';
import { NOTES } from '../files/filesData';

function formatNow(): string {
  return new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

/** Barra de ferramentas decorativa, como no app de notas de um celular. */
function Toolbar() {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
  return (
    <div className="notes-toolbar" aria-hidden="true">
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M3 14.5h18M9 5v14M15 5v14" />
      </svg>
      <span className="notes-toolbar__aa">Aa</span>
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M8 12.2l2.8 2.8L16 9.5" />
      </svg>
      <svg {...common}>
        <path d="M4 8h3l1.5-2h7L17 8h3v11H4Z" />
        <circle cx="12" cy="13" r="3.2" />
      </svg>
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9 15.5l1-3.5 4-4 2.5 2.5-4 4Z" />
      </svg>
      <svg {...common}>
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </div>
  );
}

/** App Notes: mostra o texto do arquivo aberto no Files. */
export function NotesApp() {
  const { state } = useAppStore();
  const nav = useNavigation();
  const note = state.activeNote ? NOTES[state.activeNote] : undefined;
  if (!note) return null;

  const close = nav.goBack;

  return (
    <div className="app-full notes-app">
      <div className="notes-nav">
        <button type="button" className="notes-back" onClick={close}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Files
        </button>
        <span className="notes-more" aria-hidden="true">•••</span>
        <button type="button" className="notes-done" onClick={close}>
          Done
        </button>
      </div>

      <p className="notes-date">{formatNow()}</p>

      <div className="notes-body">
        {note.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {note.links && (
          <ul className="notes-links">
            {note.links.map((l) => {
              // Links `#/...` são rotas da página (um post do blog): abrem fora do celular, na mesma aba.
              const internal = l.url.startsWith('#/');
              return (
                <li key={l.url}>
                  <a href={l.url} {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                    {l.label}
                  </a>
                  {l.detail && <span className="notes-links__detail">{l.detail}</span>}
                </li>
              );
            })}
          </ul>
        )}
        {note.link && (
          <p>
            <a href={note.link.url} target="_blank" rel="noopener noreferrer">
              {note.link.label}
            </a>
          </p>
        )}
      </div>

      <Toolbar />
    </div>
  );
}
