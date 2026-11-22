import { describe, expect, it } from 'vitest';
import { CAREER, careerSlideText } from './career';

describe('career', () => {
  it('has the fields the page needs', () => {
    for (const e of CAREER) {
      expect(e.organization).toBeTruthy();
      expect(e.role).toBeTruthy();
      expect(e.summary).toBeTruthy();
      expect(e.slideTitle).toBeTruthy();
    }
  });

  it('puts the period before the summary in slide text', () => {
    const first = CAREER[0];
    expect(careerSlideText(first)).toBe(`${first.period}. ${first.summary}`);
    const noPeriod = CAREER.find((e) => !e.period)!;
    expect(careerSlideText(noPeriod)).toBe(noPeriod.summary);
  });
});
