import { describe, expect, it } from 'vitest';
import { appReducer, backAction, initialAppStore } from './appStore';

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

describe('backAction', () => {
  it('does nothing on the home screen', () => {
    expect(backAction(initialAppStore)).toBeNull();
  });

  it('goes from Notes back to Files', () => {
    const state = appReducer(initialAppStore, { type: 'openNote', id: 'wifi' });
    expect(backAction(state)).toEqual({ type: 'closeNote' });
  });

  it('goes from the file list back to Browse', () => {
    let state = appReducer(initialAppStore, { type: 'open', id: 'files' });
    state = appReducer(state, { type: 'setFilesLocation', location: 'Cloud Drive' });
    expect(backAction(state)).toEqual({ type: 'setFilesLocation', location: null });
  });

  it('goes from Browse to home', () => {
    const state = appReducer(initialAppStore, { type: 'open', id: 'files' });
    expect(backAction(state)).toEqual({ type: 'home' });
  });

  it('goes from any other app to home', () => {
    const state = appReducer(initialAppStore, { type: 'open', id: 'instame' });
    expect(backAction(state)).toEqual({ type: 'home' });
  });
});

describe('backAction for social apps', () => {
  it('goes from a TechZap chat back to the list, then home', () => {
    let state = appReducer(initialAppStore, { type: 'open', id: 'techzap' });
    state = appReducer(state, { type: 'setTechzapSkill', id: 'react' });
    expect(backAction(state)).toEqual({ type: 'setTechzapSkill', id: null });
    state = appReducer(state, { type: 'setTechzapSkill', id: null });
    expect(backAction(state)).toEqual({ type: 'home' });
  });

  it('goes from an InstaMe view back to the profile, then home', () => {
    let state = appReducer(initialAppStore, { type: 'open', id: 'instame' });
    state = appReducer(state, { type: 'setInstameView', view: 'p:one' });
    expect(backAction(state)).toEqual({ type: 'setInstameView', view: null });
    state = appReducer(state, { type: 'setInstameView', view: null });
    expect(backAction(state)).toEqual({ type: 'home' });
  });

  it('keeps the filter and feed position across leaving the app', () => {
    let state = appReducer(initialAppStore, { type: 'setTechzapFilter', filter: 'backend' });
    state = appReducer(state, { type: 'setProjtokIndex', index: 2 });
    state = appReducer(state, { type: 'home' });
    expect(state.techzapFilter).toBe('backend');
    expect(state.projtokIndex).toBe(2);
  });
});

describe('backAction for ProjTok comments', () => {
  it('goes from comments back to the feed, then home', () => {
    let state = appReducer(initialAppStore, { type: 'open', id: 'projtok' });
    state = appReducer(state, { type: 'setProjtokComments', id: 'kronos' });
    expect(backAction(state)).toEqual({ type: 'setProjtokComments', id: null });
    state = appReducer(state, { type: 'setProjtokComments', id: null });
    expect(backAction(state)).toEqual({ type: 'home' });
  });
});

describe('motion', () => {
  it('stores and clears the transition state', () => {
    const moving = appReducer(initialAppStore, {
      type: 'setMotion',
      motion: { kind: 'open', phase: 'exit' },
    });
    expect(moving.motion).toEqual({ kind: 'open', phase: 'exit' });
    expect(appReducer(moving, { type: 'setMotion', motion: null }).motion).toBeNull();
  });
});
