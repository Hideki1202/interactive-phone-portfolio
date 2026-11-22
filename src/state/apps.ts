export type AppId =
  | 'contacts'
  | 'browser'
  | 'messages'
  | 'music'
  | 'projtok'
  | 'techzap'
  | 'instame'
  | 'files'
  | 'notes';

export interface AppDefinition {
  id: AppId;
  label: string;
  /** Fundo do ícone (cor ou gradiente); paleta própria, sem marcas de terceiros. */
  color: string;
  /** Onde o ícone aparece: grade da tela inicial, dock inferior ou nenhum (só abre por link). */
  placement: 'home' | 'dock' | 'hidden';
}

/** A ordem do dock e da grade segue a ordem desta lista. */
export const INSTALLED_APPS: readonly AppDefinition[] = [
  { id: 'contacts', label: 'Contacts', color: '#2fa84f', placement: 'dock' },
  { id: 'browser', label: 'Browser', color: 'linear-gradient(160deg, #4aa8ff, #1f5fd8)', placement: 'dock' },
  { id: 'messages', label: 'Messages', color: 'linear-gradient(160deg, #5fe07a, #1fa84a)', placement: 'dock' },
  { id: 'music', label: 'Music', color: '#0b0b0d', placement: 'dock' },
  { id: 'projtok', label: 'ProjTok', color: '#0b0b0d', placement: 'home' },
  { id: 'techzap', label: 'TechZap', color: '#25c562', placement: 'home' },
  { id: 'instame', label: 'InstaMe', color: 'linear-gradient(45deg, #f9a03f, #e1306c 55%, #7a3cf0)', placement: 'home' },
  { id: 'files', label: 'Files', color: '#3b6fd8', placement: 'home' },
  { id: 'notes', label: 'Notes', color: '#d9a400', placement: 'hidden' },
];
