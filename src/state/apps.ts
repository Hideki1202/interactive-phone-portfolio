export type AppId = 'contacts' | 'instame' | 'techzap' | 'projtok' | 'files';

export interface AppDefinition {
  id: AppId;
  label: string;
  /** Cor de fundo do ícone; paleta própria, sem marcas de terceiros. */
  color: string;
  /** Onde o ícone aparece: grade da tela inicial ou dock inferior. */
  placement: 'home' | 'dock';
}

/** A ordem do dock segue a ordem desta lista. */
export const INSTALLED_APPS: readonly AppDefinition[] = [
  { id: 'contacts', label: 'Contatos', color: '#2fa84f', placement: 'dock' },
  { id: 'instame', label: 'InstaMe', color: '#b5446e', placement: 'dock' },
  { id: 'techzap', label: 'TechZap', color: '#1f8a5b', placement: 'dock' },
  { id: 'projtok', label: 'ProjTok', color: '#111111', placement: 'dock' },
  { id: 'files', label: 'Arquivos', color: '#3b6fd8', placement: 'home' },
];
