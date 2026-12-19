import { describe, expect, it } from 'vitest';

import { Comparable, Equatable } from '@fundamentry/trait';

import { Scalar } from './Scalar.js';

class Sample extends Scalar<number, Sample> {
  protected override readonly kind = 'sample';

  static of(value: number): Sample {
    return new Sample(value);
  }

  override compareTo(other: Sample): number {
    return Math.sign(this.value() - other.value());
  }

  override toString(): string {
    return `#${String(this.value())}`;
  }
}

describe('Scalar', () => {
  describe('[Comparable.symbol]', () => {
    it.each([
      [-1, 3, 4],
      [0, 4, 4],
      [1, 4, 3],
    ])("must return '%i' for %i compared to %i", (expected, a, b) => {
      expect(Sample.of(a)[Comparable.symbol](Sample.of(b))).toBe(expected);
    });
  });

  describe('[Equatable.symbol]', () => {
    it.each([
      [true, 4, 4],
      [false, 3, 4],
    ])('must return %s for %i equated to %i', (expected, a, b) => {
      expect(Sample.of(a)[Equatable.symbol](Sample.of(b))).toBe(expected);
    });

    it('must be recognised by Equatable.equals', () => {
      expect(Equatable.equals(Sample.of(4), Sample.of(4))).toBe(true);
    });
  });

  describe('[Symbol.toPrimitive]', () => {
    it('must coerce to the string representation', () => {
      expect(String(Sample.of(7))).toBe('#7');
    });
  });
});
