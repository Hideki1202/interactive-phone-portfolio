import { useState } from 'react';

const STORAGE_KEY = 'phone-pinned';

/** Fixado (padrão): o celular acompanha a rolagem. Solto: fica no topo do resumo e rola com a página. */
export function readPhonePinned(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'false';
  } catch {
    return true;
  }
}

/** Estado do botão de fixar o celular, salvo entre visitas como o tema. */
export function usePhonePinned(): [boolean, () => void] {
  const [pinned, setPinned] = useState(readPhonePinned);
  const toggle = () => {
    setPinned((was) => {
      const next = !was;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Sem armazenamento, a escolha vale só nesta visita.
      }
      return next;
    });
  };
  return [pinned, toggle];
}
