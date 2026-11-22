import { describe, expect, it } from 'vitest';
import { CAREER } from './career';
import { PROFILE } from './contact';
import { PROJECTS } from './projects';
import { SKILLS } from './skills';
import {
  selectAbout,
  selectAboutCards,
  selectContact,
  selectExperience,
  selectProjects,
  selectSkills,
} from './summary';

describe('summary selectors', () => {
  it('About cards start with the bio and follow the posts', () => {
    const cards = selectAboutCards(PROFILE, { bio: 'Changed bio' }, [
      { id: 'pets', type: 'pets', date: '', caption: 'Changed caption', gradient: '' },
    ]);
    expect(cards[0].text).toBe('Changed bio');
    expect(cards[1]).toMatchObject({ id: 'pets', text: 'Changed caption' });
    expect(cards).toHaveLength(2);
  });

  it('About follows the profile and the bio', () => {
    const about = selectAbout({ ...PROFILE, title: 'Changed title' }, { bio: 'Changed bio' });
    expect(about.title).toBe('Changed title');
    expect(about.bio).toBe('Changed bio');
    expect(about.name).toBe(PROFILE.name);
  });

  it('Experience follows career data, in the same order', () => {
    const changed = CAREER.map((e, i) => (i === 0 ? { ...e, organization: 'Other Co' } : e));
    const items = selectExperience(changed);
    expect(items[0].organization).toBe('Other Co');
    expect(items.map((i) => i.id)).toEqual(CAREER.map((e) => e.id));
  });

  it('Projects follow project data, with links only when present', () => {
    const base = PROJECTS[0];
    const [item] = selectProjects([{ ...base, title: 'Renamed', repoUrl: 'https://x.test/r', liveUrl: undefined }]);
    expect(item.title).toBe('Renamed');
    expect(item.links).toEqual([{ label: 'Source code', url: 'https://x.test/r' }]);
  });

  it('Skills follow skill data', () => {
    const [item] = selectSkills([{ ...SKILLS[0], name: 'Renamed' }]);
    expect(item.name).toBe('Renamed');
  });

  it('Contact uses the given links', () => {
    const links = selectContact({ linkedin: 'l', github: 'g', email: 'a@b.c', emailHref: 'mailto:a@b.c' });
    expect(links.map((l) => l.href)).toEqual(['l', 'g', 'mailto:a@b.c']);
  });
});
