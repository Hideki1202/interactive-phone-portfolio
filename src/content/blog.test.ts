import { describe, expect, it } from 'vitest';
import { adjacent, findPost, listPosts, loadPostBody } from './blog';

describe('blog posts from src/content/posts', () => {
  it('loads every post, newest first', () => {
    const slugs = listPosts().map((p) => p.slug);
    expect(slugs).toContain('building-a-phone-portfolio');
    expect(slugs).toContain('specs-before-code');
    const dates = listPosts().map((p) => p.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it('loads the body of a post on demand, with its headings', async () => {
    const body = await loadPostBody('building-a-phone-portfolio');
    expect(body?.headings.map((h) => h.text)).toEqual([
      'One source of content',
      'Routes without a router',
      'Design tokens and contrast tests',
    ]);
    expect(body?.html).toContain('--shiki-dark:');
  });

  it('returns nothing for an unknown slug', async () => {
    expect(findPost('missing')).toBeUndefined();
    expect(await loadPostBody('missing')).toBeUndefined();
    expect(adjacent('missing')).toEqual({});
  });
});
