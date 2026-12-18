import { describe, expect, it } from 'vitest';
import { adjacentPosts, filterByTag, formatPostDate, sortPosts, tagsOf, type PostMeta } from './blogIndex';

function post(slug: string, date: string, tags: string[] = [], draft = false): PostMeta {
  return { slug, title: slug, date, summary: '', tags, draft, readingMinutes: 1 };
}

const ALL = [
  post('old', '2026-01-10', ['react']),
  post('draft', '2026-12-31', ['css'], true),
  post('new', '2026-11-02', ['react', 'css']),
  post('mid', '2026-06-15', ['notes']),
];

describe('sortPosts', () => {
  it('orders from newest to oldest and hides drafts in production', () => {
    expect(sortPosts(ALL, false).map((p) => p.slug)).toEqual(['new', 'mid', 'old']);
  });

  it('keeps drafts when asked (dev server)', () => {
    expect(sortPosts(ALL, true).map((p) => p.slug)).toEqual(['draft', 'new', 'mid', 'old']);
  });
});

describe('adjacentPosts', () => {
  const list = sortPosts(ALL, false);

  it('gives the older post as previous and the newer as next', () => {
    const { previous, next } = adjacentPosts(list, 'mid');
    expect(previous?.slug).toBe('old');
    expect(next?.slug).toBe('new');
  });

  it('has only next for the oldest post and only previous for the newest', () => {
    expect(adjacentPosts(list, 'old')).toEqual({ previous: undefined, next: list[1] });
    expect(adjacentPosts(list, 'new')).toEqual({ previous: list[1], next: undefined });
  });

  it('returns nothing for an unknown slug', () => {
    expect(adjacentPosts(list, 'missing')).toEqual({});
  });
});

describe('tags', () => {
  const list = sortPosts(ALL, false);

  it('lists each tag once, sorted', () => {
    expect(tagsOf(list)).toEqual(['css', 'notes', 'react']);
  });

  it('filters by tag, and falls back to all posts for an unknown tag', () => {
    expect(filterByTag(list, 'react').map((p) => p.slug)).toEqual(['new', 'old']);
    expect(filterByTag(list, 'nope')).toHaveLength(3);
    expect(filterByTag(list, null)).toHaveLength(3);
  });
});

describe('formatPostDate', () => {
  it('formats without shifting the day by time zone', () => {
    expect(formatPostDate('2026-12-01')).toBe('Dec 1, 2026');
  });
});
