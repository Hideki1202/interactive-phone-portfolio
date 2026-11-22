import { describe, expect, it } from 'vitest';
import { chooseFit } from './imageFit';

const CARD = { w: 360, h: 740 };

describe('chooseFit', () => {
  it('covers when the aspect ratio and resolution match the card', () => {
    expect(chooseFit(720, 1480, CARD.w, CARD.h)).toBe('cover');
  });

  it('covers a slightly smaller phone screenshot (within the width tolerance)', () => {
    expect(chooseFit(328, 712, CARD.w, CARD.h)).toBe('cover');
  });

  it('shows a wide image whole (contain) so it is not cropped', () => {
    expect(chooseFit(922, 654, CARD.w, CARD.h)).toBe('contain');
  });

  it('shows a small image at its natural size instead of blurring it', () => {
    expect(chooseFit(200, 300, CARD.w, CARD.h)).toBe('scale-down');
  });

  it('falls back to contain when sizes are unknown', () => {
    expect(chooseFit(0, 0, CARD.w, CARD.h)).toBe('contain');
    expect(chooseFit(720, 1280, 0, 0)).toBe('contain');
  });
});
