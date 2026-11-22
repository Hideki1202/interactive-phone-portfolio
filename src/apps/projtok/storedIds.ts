import { useCallback, useState } from 'react';

/** Adiciona o id se não estiver na lista; remove se estiver. */
export function toggleId(list: readonly string[], id: string): string[] {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

function read(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function write(key: string, list: readonly string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Sem armazenamento (modo privado, bloqueado): o estado vale só nesta visita.
  }
}

/** Lista de ids marcados (curtidos, salvos), guardada no navegador do visitante. */
export function useStoredIds(key: string) {
  const [ids, setIds] = useState<string[]>(() => read(key));

  const toggle = useCallback(
    (id: string) => {
      setIds((current) => {
        const next = toggleId(current, id);
        write(key, next);
        return next;
      });
    },
    [key],
  );

  return { ids, toggle };
}
