import { useState } from 'react';

/**
 * Fixar o celular ao lado do resumo (ele acompanha a rolagem e troca de app) ou deixá-lo solto
 * no topo. Toda visita começa solta; o visitante fixa pelo botão acima do aparelho, e a escolha
 * vale até recarregar a página.
 */
export function usePhonePinned(): [boolean, () => void] {
  const [pinned, setPinned] = useState(false);
  const toggle = () => setPinned((was) => !was);
  return [pinned, toggle];
}
