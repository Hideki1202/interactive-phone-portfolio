import { describe, expect, it } from 'vitest';
import { buildMonth, msUntilMidnight } from './calendar';

describe('buildMonth', () => {
  it('starts weeks on Sunday and pads the first week (Nov 2026 starts on a Sunday)', () => {
    const weeks = buildMonth(2026, 10);
    expect(weeks[0][0]).toBe(1);
    expect(weeks.every((w) => w.length === 7)).toBe(true);
  });

  it('pads with null before day 1 (Dec 2026 starts on a Tuesday)', () => {
    const weeks = buildMonth(2026, 11);
    expect(weeks[0].slice(0, 3)).toEqual([null, null, 1]);
  });

  it('contains every day of the month exactly once', () => {
    const days = buildMonth(2026, 10).flat().filter((d): d is number => d !== null);
    expect(days).toHaveLength(30);
    expect(days[0]).toBe(1);
    expect(days[29]).toBe(30);
  });

  it('handles leap years (Feb 2024 has 29 days)', () => {
    const days = buildMonth(2024, 1).flat().filter((d): d is number => d !== null);
    expect(days).toHaveLength(29);
  });

  it('pads the last week with null after the last day', () => {
    const weeks = buildMonth(2026, 10);
    const last = weeks[weeks.length - 1];
    expect(last[last.length - 1]).toBeNull();
    expect(last.includes(30)).toBe(true);
  });
});

describe('msUntilMidnight', () => {
  it('returns the time left until the next midnight', () => {
    expect(msUntilMidnight(new Date(2026, 10, 22, 23, 0, 0, 0))).toBe(60 * 60 * 1000);
  });

  it('never returns zero or a negative value', () => {
    expect(msUntilMidnight(new Date(2026, 10, 22, 0, 0, 0, 0))).toBeGreaterThan(0);
  });
});
