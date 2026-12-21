import { describe, expect, it } from 'vitest';
import { listPosts, type PostMeta } from '../../content/blog';
import { blogNote, FILES, NOTES } from './filesData';

function post(n: number): PostMeta {
  return { slug: `p${n}`, title: `Post ${n}`, date: `2026-12-0${n}`, summary: '', tags: [], draft: false, readingMinutes: 1 };
}

describe('blogNote', () => {
  it('lists up to three posts, in the given order, then "All posts"', () => {
    const note = blogNote([post(4), post(3), post(2), post(1)]);
    expect(note.links?.map((l) => l.label)).toEqual(['Post 4', 'Post 3', 'Post 2', 'All posts']);
    expect(note.links?.[0]).toEqual({ label: 'Post 4', url: '#/blog/p4', detail: 'Dec 4, 2026' });
    expect(note.links?.[3]).toEqual({ label: 'All posts', url: '#/blog' });
  });

  it('lists only the posts that exist', () => {
    expect(blogNote([post(1)]).links?.map((l) => l.label)).toEqual(['Post 1', 'All posts']);
    expect(blogNote([post(2), post(1)]).links).toHaveLength(3);
  });

  it('still links to the blog when there are no posts', () => {
    const note = blogNote([]);
    expect(note.paragraphs).toEqual(['No posts yet.']);
    expect(note.links).toEqual([{ label: 'All posts', url: '#/blog' }]);
  });

  it('is listed in Files and built from the real posts', () => {
    expect(FILES.some((f) => f.id === 'blog' && f.kind === 'txt')).toBe(true);
    expect(NOTES.blog.links?.[0].url).toBe(`#/blog/${listPosts()[0].slug}`);
  });
});
