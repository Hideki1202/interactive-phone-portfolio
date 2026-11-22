import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '../../state/appStore';
import { FILES, LOCATIONS, openResume, type FileDefinition } from './filesData';

const LEAVE_MS = 240;

function Chevron() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 1l6 6-6 6" />
    </svg>
  );
}

function SearchField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="search-field">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        type="search"
        placeholder="Search"
        aria-label="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function LocationIcon({ id, color }: { id: string; color: string }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
  switch (id) {
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 .5 9.5Z" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...common}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M11 18.5h2" />
        </svg>
      );
    case 'shared':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="7" rx="2" />
          <rect x="3" y="13" width="18" height="7" rx="2" />
          <path d="M7 7.5h.01M7 16.5h.01" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
        </svg>
      );
  }
}

function BrowseScreen() {
  const { dispatch } = useAppStore();
  const [query, setQuery] = useState('');
  const locations = LOCATIONS.filter((l) => l.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="files-screen">
      <h1 className="files-title">Browse</h1>
      <SearchField value={query} onChange={setQuery} />

      <h2 className="files-section">Locations</h2>
      <ul className="files-card">
        {locations.map((loc) => (
          <li key={loc.id}>
            <button
              type="button"
              className="files-row"
              onClick={() => dispatch({ type: 'setFilesLocation', location: loc.label })}
            >
              <LocationIcon id={loc.id} color={loc.color} />
              <span className="files-row__label">{loc.label}</span>
              <Chevron />
            </button>
          </li>
        ))}
        {locations.length === 0 && <li className="files-empty">No locations found</li>}
      </ul>

      <h2 className="files-section">Tags</h2>
    </div>
  );
}

function FileIcon({ kind }: { kind: FileDefinition['kind'] }) {
  return (
    <span className={`file-paper file-paper--${kind}`} aria-hidden="true">
      {kind === 'pdf' ? (
        <span className="file-paper__badge">PDF</span>
      ) : (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M5 6h14M5 10h14M5 14h14M5 18h9" />
        </svg>
      )}
    </span>
  );
}

function FileListScreen({ location }: { location: string }) {
  const { dispatch } = useAppStore();
  const [query, setQuery] = useState('');
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const files = FILES.filter((f) => f.name.toLowerCase().includes(query.trim().toLowerCase()));

  const openFile = (file: FileDefinition) => {
    if (file.kind === 'pdf') {
      openResume();
      return;
    }
    // Animação de redirecionamento: Files sai para a esquerda e Notes entra pela direita.
    // Com movimento reduzido, o CSS troca o deslize por um fade (sem movimento).
    setLeaving(true);
    timer.current = window.setTimeout(() => dispatch({ type: 'openNote', id: file.id }), LEAVE_MS);
  };

  return (
    <div className={`files-screen${leaving ? ' files-screen--leaving' : ''}`}>
      <div className="files-nav">
        <button type="button" className="files-back" onClick={() => dispatch({ type: 'setFilesLocation', location: null })}>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 1L2 8l6 7" />
          </svg>
          Browse
        </button>
        <span className="files-nav__title">{location}</span>
        <span className="files-more" aria-hidden="true">•••</span>
      </div>

      <SearchField value={query} onChange={setQuery} />

      <ul className="file-grid">
        {files.map((file) => (
          <li key={file.id}>
            <button type="button" className="file-tile" onClick={() => openFile(file)}>
              <FileIcon kind={file.kind} />
              <span className="file-tile__name">{file.name}</span>
              <span className="file-tile__meta">{file.date}</span>
              <span className="file-tile__meta">{file.size}</span>
            </button>
          </li>
        ))}
      </ul>
      {files.length === 0 && <p className="files-empty">No files found</p>}
    </div>
  );
}

/** App Files: Browse -> lista de arquivos (a mesma para qualquer local). */
export function FilesApp() {
  const { state } = useAppStore();
  return (
    <div className="app-full files-app">
      {state.filesLocation ? <FileListScreen location={state.filesLocation} /> : <BrowseScreen />}
    </div>
  );
}
