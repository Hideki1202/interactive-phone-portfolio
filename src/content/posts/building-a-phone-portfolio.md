---
title: Building a portfolio that looks like a phone
date: 2026-12-15
summary: "Why my portfolio opens on a phone screen, and the three decisions that kept it simple: one source of content, hash routes and design tokens."
tags: [react, css, design]
---

Most portfolios are a long page with a few sections. I wanted mine to feel like picking up my phone: you open apps, scroll a feed of projects and read messages about the tools I use. This post covers how it is built.

## One source of content

Every app on the phone and every section of the regular page read from the same files in `src/content/`. Projects live in one array, skills in another, my career in a third. The phone's feed and the page's project grid are two views of the same data, so they never drift apart.

```ts
export interface Project {
  id: string;
  title: string;
  problem: string;
  tags: string[];
}
```

## Routes without a router

The site is served from GitHub Pages, which has no server to rewrite paths. Instead of adding a router, the app reads `location.hash`: `#projects` scrolls to a section, while `#/projects/kronos` opens a full project page.

```ts
const PROJECT_HASH = /^#\/projects\/([a-z0-9-]+)$/i;

export function projectIdFromHash(hash: string): string | null {
  const match = PROJECT_HASH.exec(hash);
  return match ? match[1] : null;
}
```

## Design tokens and contrast tests

Colors are CSS variables with a light and a dark value, and a unit test reads the stylesheet and checks every text color against its background. If a change drops below 4.5:1, the build fails before anyone sees it.

That is the whole trick: a small set of rules, checked by tests, so the playful parts can stay playful.
