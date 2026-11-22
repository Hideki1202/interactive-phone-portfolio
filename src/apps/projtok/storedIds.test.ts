import { describe, expect, it } from 'vitest';
import { toggleId } from './storedIds';

describe('toggleId', () => {
  it('adds an id that is not in the list', () => {
    expect(toggleId(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('removes an id that is already in the list', () => {
    expect(toggleId(['a', 'b'], 'a')).toEqual(['b']);
  });

  it('does not mutate the original list', () => {
    const list = ['a'];
    toggleId(list, 'b');
    expect(list).toEqual(['a']);
  });
});
