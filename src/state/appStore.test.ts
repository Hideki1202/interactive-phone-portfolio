import { describe, expect, it } from 'vitest';
import { appReducer, initialAppStore } from './appStore';

describe('appReducer files and notes', () => {
  it('opens a note in the Notes app', () => {
    const next = appReducer(initialAppStore, { type: 'openNote', id: 'wifi' });
    expect(next.activeApp).toBe('notes');
    expect(next.activeNote).toBe('wifi');
  });

  it('returns to Files and clears the note on closeNote', () => {
    const open = appReducer(initialAppStore, { type: 'openNote', id: 'wifi' });
    const closed = appReducer(open, { type: 'closeNote' });
    expect(closed.activeApp).toBe('files');
    expect(closed.activeNote).toBeNull();
  });

  it('keeps the Files location across notes and home', () => {
    let state = appReducer(initialAppStore, { type: 'setFilesLocation', location: 'Cloud Drive' });
    state = appReducer(state, { type: 'openNote', id: 'wifi' });
    state = appReducer(state, { type: 'closeNote' });
    state = appReducer(state, { type: 'home' });
    expect(state.filesLocation).toBe('Cloud Drive');
  });
});
