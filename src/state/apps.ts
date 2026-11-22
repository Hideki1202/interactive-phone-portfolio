export type AppId = 'contacts' | 'instame' | 'techzap' | 'projtok' | 'files' | 'notes';

export interface AppDefinition {
  id: AppId;
  label: string;
  /** Cor de fundo do ícone; paleta própria, sem marcas de terceiros. */
  color: string;
  /** Onde o ícone aparece: grade da tela inicial, dock inferior ou nenhum (só abre por link). */
  placement: 'home' | 'dock' | 'hidden';
}

/** A ordem do dock segue a ordem desta lista. */
export const INSTALLED_APPS: readonly AppDefinition[] = [
  { id: 'contacts', label: 'Contacts', color: '#2fa84f', placement: 'dock' },
  { id: 'instame', label: 'InstaMe', color: '#b5446e', placement: 'dock' },
  { id: 'techzap', label: 'TechZap', color: '#1f8a5b', placement: 'dock' },
  { id: 'projtok', label: 'ProjTok', color: '#111111', placement: 'dock' },
  { id: 'files', label: 'Files', color: '#3b6fd8', placement: 'home' },
  { id: 'notes', label: 'Notes', color: '#d9a400', placement: 'hidden' },
];
