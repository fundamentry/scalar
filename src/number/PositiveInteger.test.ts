import { describe, expect, expectTypeOf, it } from 'vitest';

import { Discrete } from '@fundamentry/trait';

import { PositiveInteger } from './PositiveInteger.js';

const INVALID_VALUES = [
  0,
  -0,
  -1,
  Number.MIN_SAFE_INTEGER,
  1.5,
  NaN,
  Infinity,
  -Infinity,
  Number.MAX_SAFE_INTEGER + 1,
];

const VALID_VALUES = [1, 2, 42, Number.MAX_SAFE_INTEGER];

describe('PositiveInteger', () => {
  describe('of', () => {
    it.each(INVALID_VALUES)("must throw for '%s'", value => {
      expect(() => PositiveInteger.of(value)).toThrow(
        new RangeError(`Invalid positive integer value: ${String(value)}`)
      );
    });

    it.each(VALID_VALUES)("must accept '%s'", value => {
      expect(PositiveInteger.of(value).value()).toBe(value);
    });
  });

  describe('isValid', () => {
    it.each(INVALID_VALUES)("must reject '%s'", value => {
      expect(PositiveInteger.isValid(value)).toBe(false);
    });

    it.each(VALID_VALUES)("must accept '%s'", value => {
      expect(PositiveInteger.isValid(value)).toBe(true);
    });
  });

  describe('value', () => {
    it('must return the wrapped positive integer', () => {
      expect(PositiveInteger.of(5).value()).toBe(5);
    });
  });

  describe('compareTo', () => {
    it.each([
      [-1, 3, 4],
      [0, 4, 4],
      [1, 4, 3],
    ])("must return '%i' for compareTo(%i, %i)", (expected, a, b) => {
      expect(PositiveInteger.of(a).compareTo(PositiveInteger.of(b))).toBe(
        expected
      );
    });
  });

  describe('equals', () => {
    it.each([
      [true, 4, 4],
      [false, 3, 4],
    ])('must return %s for %i.equals(%i)', (expected, a, b) => {
      expect(PositiveInteger.of(a).equals(PositiveInteger.of(b))).toBe(
        expected
      );
    });
  });

  describe('increment', () => {
    it.each([
      [1, 2],
      [41, 42],
    ])('must increment %i to %i', (value, expected) => {
      expect(PositiveInteger.of(value).increment().value()).toBe(expected);
    });

    it('must not mutate the original positive integer', () => {
      const positive = PositiveInteger.of(1);

      positive.increment();

      expect(positive.value()).toBe(1);
    });

    it('must throw past the maximum safe integer', () => {
      expect(() =>
        PositiveInteger.of(Number.MAX_SAFE_INTEGER).increment()
      ).toThrow(
        new RangeError(
          `Invalid positive integer value: ${String(Number.MAX_SAFE_INTEGER + 1)}`
        )
      );
    });
  });

  describe('decrement', () => {
    it.each([
      [2, 1],
      [43, 42],
    ])('must decrement %i to %i', (value, expected) => {
      expect(PositiveInteger.of(value).decrement().value()).toBe(expected);
    });

    it('must not mutate the original positive integer', () => {
      const positive = PositiveInteger.of(2);

      positive.decrement();

      expect(positive.value()).toBe(2);
    });

    it('must throw below one', () => {
      expect(() => PositiveInteger.of(1).decrement()).toThrow(
        new RangeError('Invalid positive integer value: 0')
      );
    });
  });

  describe('[Discrete.successor]', () => {
    it('must satisfy the trait', () => {
      expectTypeOf<PositiveInteger>().toExtend<Discrete<PositiveInteger>>();
    });

    it.each([
      [1, 2],
      [41, 42],
    ])('must step %i to %i', (value, expected) => {
      expect(PositiveInteger.of(value)[Discrete.successor]().value()).toBe(
        expected
      );
    });

    it('must equal increment', () => {
      const positive = PositiveInteger.of(41);

      expect(positive[Discrete.successor]().equals(positive.increment())).toBe(
        true
      );
    });
  });

  describe('[Discrete.predecessor]', () => {
    it.each([
      [2, 1],
      [43, 42],
    ])('must step %i to %i', (value, expected) => {
      expect(PositiveInteger.of(value)[Discrete.predecessor]().value()).toBe(
        expected
      );
    });

    it('must equal decrement', () => {
      const positive = PositiveInteger.of(43);

      expect(
        positive[Discrete.predecessor]().equals(positive.decrement())
      ).toBe(true);
    });
  });

  describe('toString', () => {
    it.each([
      [1, '1'],
      [42, '42'],
    ])("must stringify %i as '%s'", (value, expected) => {
      expect(PositiveInteger.of(value).toString()).toBe(expected);
    });
  });
});
