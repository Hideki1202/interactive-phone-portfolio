import { describe, expect, it } from 'vitest';
import { compilePost } from './posts';

const SOURCE = `---
title: Hello world
date: 2026-12-01
summary: A first post.
tags: [React, css]
cover: /media/blog/cover.png
coverAlt: A desk
---

# Intro

Read [the docs](https://example.com) or [my projects](#/projects/kronos).

## Setup & run

\`\`\`ts
const answer: number = 42;
\`\`\`

## Setup & run

![A diagram](/media/blog/diagram.png)

\`\`\`notalanguage
plain
\`\`\`
`;

describe('compilePost', () => {
  it('reads the frontmatter, with the base applied to the cover and lowercase tags', async () => {
    const { meta } = await compilePost(SOURCE, 'hello-world', '/repo/');
    expect(meta).toMatchObject({
      slug: 'hello-world',
      title: 'Hello world',
      date: '2026-12-01',
      summary: 'A first post.',
      tags: ['react', 'css'],
      cover: '/repo/media/blog/cover.png',
      coverAlt: 'A desk',
      draft: false,
      readingMinutes: 1,
    });
  });

  it('accepts a quoted date and rejects a missing title', async () => {
    const quoted = SOURCE.replace('date: 2026-12-01', 'date: "2026-12-02"');
    expect((await compilePost(quoted, 'x')).meta.date).toBe('2026-12-02');
    await expect(compilePost(SOURCE.replace('title: Hello world\n', ''), 'x')).rejects.toThrow(/title/);
  });

  it('turns body h1 into h2 and gives every heading a unique id', async () => {
    const { html, headings } = await compilePost(SOURCE, 'x');
    expect(html).not.toContain('<h1');
    expect(headings).toEqual([
      { id: 'intro', text: 'Intro', depth: 2 },
      { id: 'setup-run', text: 'Setup & run', depth: 2 },
      { id: 'setup-run-2', text: 'Setup & run', depth: 2 },
    ]);
    expect(html).toContain('<h2 id="setup-run-2">');
  });

  it('opens external links in a new tab and keeps internal links in place', async () => {
    const { html } = await compilePost(SOURCE, 'x', '/repo/');
    expect(html).toContain('<a href="https://example.com" target="_blank" rel="noopener noreferrer">the docs</a>');
    expect(html).toContain('<a href="#/projects/kronos">my projects</a>');
  });

  it('adds the base to images and loads them lazily', async () => {
    const { html } = await compilePost(SOURCE, 'x', '/repo/');
    expect(html).toContain('<img src="/repo/media/blog/diagram.png" alt="A diagram" loading="lazy"');
  });

  it('highlights code with both theme palettes and falls back to plain text', async () => {
    const { html } = await compilePost(SOURCE, 'x');
    expect(html).toContain('data-lang="ts"');
    expect(html).toContain('--shiki-light:');
    expect(html).toContain('--shiki-dark:');
    expect(html).toContain('data-lang="text"');
  });
});
