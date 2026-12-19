import { describe, expect, expectTypeOf, it } from 'vitest';

import { Discrete } from '@fundamentry/trait';

import { NonNegativeInteger } from './NonNegativeInteger.js';

const INVALID_VALUES = [
  -1,
  Number.MIN_SAFE_INTEGER,
  1.5,
  NaN,
  Infinity,
  -Infinity,
  Number.MAX_SAFE_INTEGER + 1,
];

const VALID_VALUES = [0, 1, 42, Number.MAX_SAFE_INTEGER];

describe('NonNegativeInteger', () => {
  describe('of', () => {
    it.each(INVALID_VALUES)("must throw for '%s'", value => {
      expect(() => NonNegativeInteger.of(value)).toThrow(
        new RangeError(`Invalid non-negative integer value: ${String(value)}`)
      );
    });

    it.each(VALID_VALUES)("must accept '%s'", value => {
      expect(NonNegativeInteger.of(value).value()).toBe(value);
    });
  });

  describe('isValid', () => {
    it.each(INVALID_VALUES)("must reject '%s'", value => {
      expect(NonNegativeInteger.isValid(value)).toBe(false);
    });

    it.each(VALID_VALUES)("must accept '%s'", value => {
      expect(NonNegativeInteger.isValid(value)).toBe(true);
    });
  });

  describe('value', () => {
    it('must return the wrapped non-negative integer', () => {
      expect(NonNegativeInteger.of(5).value()).toBe(5);
    });

    it('must normalise -0 to 0', () => {
      expect(Object.is(NonNegativeInteger.of(-0).value(), 0)).toBe(true);
    });
  });

  describe('compareTo', () => {
    it.each([
      [-1, 3, 4],
      [0, 4, 4],
      [1, 4, 3],
    ])("must return '%i' for compareTo(%i, %i)", (expected, a, b) => {
      expect(NonNegativeInteger.of(a).compareTo(NonNegativeInteger.of(b))).toBe(
        expected
      );
    });
  });

  describe('equals', () => {
    it.each([
      [true, 4, 4],
      [false, 3, 4],
    ])('must return %s for %i.equals(%i)', (expected, a, b) => {
      expect(NonNegativeInteger.of(a).equals(NonNegativeInteger.of(b))).toBe(
        expected
      );
    });
  });

  describe('increment', () => {
    it.each([
      [0, 1],
      [41, 42],
    ])('must increment %i to %i', (value, expected) => {
      expect(NonNegativeInteger.of(value).increment().value()).toBe(expected);
    });

    it('must not mutate the original non-negative integer', () => {
      const nonNegative = NonNegativeInteger.of(1);

      nonNegative.increment();

      expect(nonNegative.value()).toBe(1);
    });

    it('must throw past the maximum safe integer', () => {
      expect(() =>
        NonNegativeInteger.of(Number.MAX_SAFE_INTEGER).increment()
      ).toThrow(
        new RangeError(
          `Invalid non-negative integer value: ${String(Number.MAX_SAFE_INTEGER + 1)}`
        )
      );
    });
  });

  describe('decrement', () => {
    it.each([
      [1, 0],
      [43, 42],
    ])('must decrement %i to %i', (value, expected) => {
      expect(NonNegativeInteger.of(value).decrement().value()).toBe(expected);
    });

    it('must not mutate the original non-negative integer', () => {
      const nonNegative = NonNegativeInteger.of(1);

      nonNegative.decrement();

      expect(nonNegative.value()).toBe(1);
    });

    it('must throw below zero', () => {
      expect(() => NonNegativeInteger.of(0).decrement()).toThrow(
        new RangeError('Invalid non-negative integer value: -1')
      );
    });
  });

  describe('[Discrete.successor]', () => {
    it('must satisfy the trait', () => {
      expectTypeOf<NonNegativeInteger>().toExtend<
        Discrete<NonNegativeInteger>
      >();
    });

    it.each([
      [0, 1],
      [41, 42],
    ])('must step %i to %i', (value, expected) => {
      expect(NonNegativeInteger.of(value)[Discrete.successor]().value()).toBe(
        expected
      );
    });

    it('must equal increment', () => {
      const nonNegative = NonNegativeInteger.of(41);

      expect(
        nonNegative[Discrete.successor]().equals(nonNegative.increment())
      ).toBe(true);
    });
  });

  describe('[Discrete.predecessor]', () => {
    it.each([
      [1, 0],
      [43, 42],
    ])('must step %i to %i', (value, expected) => {
      expect(NonNegativeInteger.of(value)[Discrete.predecessor]().value()).toBe(
        expected
      );
    });

    it('must equal decrement', () => {
      const nonNegative = NonNegativeInteger.of(43);

      expect(
        nonNegative[Discrete.predecessor]().equals(nonNegative.decrement())
      ).toBe(true);
    });
  });

  describe('toString', () => {
    it.each([
      [0, '0'],
      [42, '42'],
    ])("must stringify %i as '%s'", (value, expected) => {
      expect(NonNegativeInteger.of(value).toString()).toBe(expected);
    });
  });
});
