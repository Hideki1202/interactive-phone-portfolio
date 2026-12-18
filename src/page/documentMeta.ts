import { useEffect } from 'react';

export const SITE_NAME = 'Matheus Hideki';

/** O que a função precisa do `document`: o título e a meta description (testável sem navegador). */
export interface MetaDocument {
  title: string;
  head: { appendChild(node: unknown): unknown };
  querySelector(selector: 'meta[name="description"]'): { content: string } | null;
  createElement(tag: 'meta'): { name: string; content: string };
}

/**
 * Troca o título da aba e a meta description, e devolve a função que volta aos valores anteriores.
 * Se a página não tinha meta description, ela é criada e depois fica vazia.
 */
export function applyDocumentMeta(doc: MetaDocument, title: string, description: string): () => void {
  const previousTitle = doc.title;
  let meta = doc.querySelector('meta[name="description"]');
  if (!meta) {
    const created = doc.createElement('meta');
    created.name = 'description';
    doc.head.appendChild(created);
    meta = created;
  }
  const previousDescription = meta.content;
  const target = meta;

  doc.title = title;
  target.content = description;
  return () => {
    doc.title = previousTitle;
    target.content = previousDescription;
  };
}

/** Título "<página> · Matheus Hideki" e descrição enquanto a tela está montada. */
export function useDocumentMeta(page: string, description: string): void {
  useEffect(
    () => applyDocumentMeta(document as unknown as MetaDocument, `${page} · ${SITE_NAME}`, description),
    [page, description],
  );
}
