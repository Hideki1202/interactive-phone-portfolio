import { describe, expect, it } from 'vitest';
import { projectHash, projectIdFromHash } from './route';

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
