/**
 * Tema da página: claro por padrão; o visitante troca pelo botão da navbar e a escolha fica salva.
 * O tema vai em `data-theme` no <html>, e page.css troca os tokens quando ele é "dark".
 */
export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

export function readTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Sem armazenamento (modo privado, por exemplo), o tema vale só nesta visita.
  }
}

// Aplica já no carregamento do módulo, antes da primeira pintura da página.
applyTheme(readTheme());
