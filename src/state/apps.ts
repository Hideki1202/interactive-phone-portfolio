export type AppId = 'projtok' | 'techzap' | 'instame' | 'files';

export interface AppDefinition {
  id: AppId;
  label: string;
  /** Cor de fundo do ícone; paleta própria, sem marcas de terceiros. */
  color: string;
}

export const INSTALLED_APPS: readonly AppDefinition[] = [
  { id: 'projtok', label: 'ProjTok', color: '#111111' },
  { id: 'techzap', label: 'TechZap', color: '#1f8a5b' },
  { id: 'instame', label: 'InstaMe', color: '#b5446e' },
  { id: 'files', label: 'Arquivos', color: '#3b6fd8' },
];
