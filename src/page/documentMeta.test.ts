import { describe, expect, it } from 'vitest';
import { applyDocumentMeta, type MetaDocument } from './documentMeta';

function fakeDocument(description: string | null): MetaDocument & { appended: unknown[] } {
  let meta = description === null ? null : { name: 'description', content: description };
  const appended: unknown[] = [];
  return {
    title: 'Interactive Portfolio',
    appended,
    head: {
      appendChild(node) {
        appended.push(node);
        meta = node as { name: string; content: string };
        return node;
      },
    },
    querySelector: () => meta,
    createElement: () => ({ name: '', content: '' }),
  };
}

describe('applyDocumentMeta', () => {
  it('sets the title and description, then restores them', () => {
    const doc = fakeDocument('Home description');
    const restore = applyDocumentMeta(doc, 'Hello · Matheus Hideki', 'A post.');
    expect(doc.title).toBe('Hello · Matheus Hideki');
    expect(doc.querySelector('meta[name="description"]')?.content).toBe('A post.');

    restore();
    expect(doc.title).toBe('Interactive Portfolio');
    expect(doc.querySelector('meta[name="description"]')?.content).toBe('Home description');
  });

  it('creates the description tag when the page has none', () => {
    const doc = fakeDocument(null);
    const restore = applyDocumentMeta(doc, 'Blog · Matheus Hideki', 'All posts.');
    expect(doc.appended).toHaveLength(1);
    expect(doc.querySelector('meta[name="description"]')?.content).toBe('All posts.');
    restore();
    expect(doc.querySelector('meta[name="description"]')?.content).toBe('');
  });
});
