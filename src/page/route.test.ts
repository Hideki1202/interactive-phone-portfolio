import { describe, expect, it } from 'vitest';
import { blogHash, postHash, projectHash, projectIdFromHash, viewFromHash, viewKey } from './route';

describe('projectIdFromHash', () => {
  it('reads the id from a project hash', () => {
    expect(projectIdFromHash('#/projects/kronos')).toBe('kronos');
    expect(projectIdFromHash(projectHash('giftmemories'))).toBe('giftmemories');
  });

  it('returns null for section anchors and empty hashes', () => {
    expect(projectIdFromHash('')).toBeNull();
    expect(projectIdFromHash('#projects')).toBeNull();
    expect(projectIdFromHash('#phone')).toBeNull();
    expect(projectIdFromHash('#/projects/')).toBeNull();
  });

  it('rejects ids with characters outside the slug format', () => {
    expect(projectIdFromHash('#/projects/a/b')).toBeNull();
    expect(projectIdFromHash('#/projects/x?y')).toBeNull();
  });
});

describe('viewFromHash', () => {
  it('reads the blog list, with and without a tag', () => {
    expect(viewFromHash('#/blog')).toEqual({ kind: 'blog-list', tag: null });
    expect(viewFromHash('#/blog/')).toEqual({ kind: 'blog-list', tag: null });
    expect(viewFromHash('#/blog?tag=react')).toEqual({ kind: 'blog-list', tag: 'react' });
    expect(viewFromHash(blogHash('React'))).toEqual({ kind: 'blog-list', tag: 'react' });
    expect(viewFromHash('#/blog?tag=')).toEqual({ kind: 'blog-list', tag: null });
  });

  it('reads a post slug', () => {
    expect(viewFromHash('#/blog/specs-before-code')).toEqual({ kind: 'blog-post', slug: 'specs-before-code' });
    expect(viewFromHash(postHash('hello'))).toEqual({ kind: 'blog-post', slug: 'hello' });
  });

  it('keeps project pages and treats anchors and empty hashes as home', () => {
    expect(viewFromHash('#/projects/kronos')).toEqual({ kind: 'project', id: 'kronos' });
    expect(viewFromHash('#projects')).toEqual({ kind: 'home' });
    expect(viewFromHash('')).toEqual({ kind: 'home' });
    expect(viewFromHash('#blog')).toEqual({ kind: 'home' });
    expect(viewFromHash('#/blog/a/b')).toEqual({ kind: 'home' });
  });

  it('gives a stable key per view', () => {
    expect(viewKey(viewFromHash('#/blog?tag=css'))).toBe(viewKey(viewFromHash('#/blog')));
    expect(viewKey(viewFromHash('#/blog/x'))).toBe('post:x');
  });
});
