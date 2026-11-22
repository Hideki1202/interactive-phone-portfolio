import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./page.css', import.meta.url), 'utf8');

function lum(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string): number {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Lê os tokens `--p-*` do primeiro bloco `:root` após o marcador (ou do primeiro). */
function tokens(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of block.matchAll(/--p-([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)) out[m[1]] = m[2];
  return out;
}

const lightBlock = css.slice(0, css.indexOf('@media'));
const darkBlock = css.slice(
  css.indexOf('(prefers-color-scheme: dark)'),
  css.indexOf('/* Contraste aumentado'),
);

describe.each([
  ['light', tokens(lightBlock)],
  ['dark', tokens(darkBlock)],
])('%s appearance', (_name, t) => {
  it('defines every token', () => {
    for (const k of ['surface', 'raised', 'content', 'content-secondary', 'accent', 'on-accent', 'signal', 'border']) {
      expect(t[k], k).toBeTruthy();
    }
  });

  it('keeps text at 4.5:1 or better', () => {
    for (const bg of ['surface', 'raised']) {
      expect(ratio(t.content, t[bg])).toBeGreaterThanOrEqual(4.5);
      expect(ratio(t['content-secondary'], t[bg])).toBeGreaterThanOrEqual(4.5);
    }
    expect(ratio(t.accent, t.surface)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(t['on-accent'], t.accent)).toBeGreaterThanOrEqual(4.5);
    expect(ratio(t.signal, t.raised)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps borders at 3:1 or better', () => {
    expect(ratio(t.border, t.surface)).toBeGreaterThanOrEqual(3);
  });
});

describe('type roles', () => {
  it('uses rem and never goes below 12px', () => {
    for (const m of css.matchAll(/--t-[a-z]+:\s*([^;]+);/g)) {
      expect(m[1]).not.toMatch(/px/);
    }
    const caption = /--t-caption:\s*([\d.]+)rem/.exec(css);
    expect(Number(caption![1]) * 16).toBeGreaterThanOrEqual(12);
    const body = /--t-body:\s*([\d.]+)rem/.exec(css);
    expect(Number(body![1]) * 16).toBe(17);
  });
});
