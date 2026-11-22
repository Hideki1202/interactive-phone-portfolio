import { describe, expect, it } from 'vitest';
import { isSettled, stepTowards, SETTLE_DISTANCE } from './cursorMath';

describe('stepTowards', () => {
  it('moves a fraction of the distance toward the target', () => {
    expect(stepTowards(0, 100, 0.5)).toBe(50);
  });

  it('converges below the settle distance', () => {
    let pos = { x: 0, y: 0 };
    const target = { x: 300, y: -120 };
    for (let i = 0; i < 200; i++) {
      pos = { x: stepTowards(pos.x, target.x), y: stepTowards(pos.y, target.y) };
    }
    expect(Math.hypot(target.x - pos.x, target.y - pos.y)).toBeLessThan(SETTLE_DISTANCE);
  });
});

describe('isSettled', () => {
  it('is true within the settle distance', () => {
    expect(isSettled({ x: 10, y: 10 }, { x: 10.2, y: 10.2 })).toBe(true);
  });

  it('is false when far from the target', () => {
    expect(isSettled({ x: 0, y: 0 }, { x: 5, y: 0 })).toBe(false);
  });
});
