import { describe, expect, expectTypeOf, it } from 'vitest';

import { Discrete } from '@fundamentry/trait';

import { UnicodeScalarValue } from './UnicodeScalarValue.js';

const INVALID_VALUES = [1.5, -1, 0x10ffff + 1, 0xd800, 0xdbff, 0xdc00, 0xdfff];

const VALID_VALUES = [0, 0x41, 0xd7ff, 0xe000, 0x10ffff];

describe('UnicodeScalarValue', () => {
  describe('of', () => {
    describe('given a number', () => {
      it.each(INVALID_VALUES)("must throw for '%s'", value => {
        expect(() => UnicodeScalarValue.of(value)).toThrow(
          new RangeError(`Invalid Unicode scalar value: ${String(value)}`)
        );
      });

      it.each(VALID_VALUES)("must accept '%s'", value => {
        expect(UnicodeScalarValue.of(value).value()).toBe(value);
      });
    });

    describe('given a character', () => {
      it.each(['', 'ab', 'e\u0301'])("must throw for '%s'", character => {
        expect(() => UnicodeScalarValue.of(character)).toThrow(
          new RangeError(
            `Invalid character value: ${JSON.stringify(character)}`
          )
        );
      });

      it('must throw for a lone surrogate', () => {
        expect(() => UnicodeScalarValue.of('\ud800')).toThrow(
          new RangeError(`Invalid Unicode scalar value: ${String(0xd800)}`)
        );
      });

      it.each([
        ['A', 0x41],
        ['😀', 0x1f600],
      ])("must accept '%s'", (character, expected) => {
        expect(UnicodeScalarValue.of(character).value()).toBe(expected);
      });
    });
  });

  describe('split', () => {
    it('must return the scalars in order', () => {
      expect(
        UnicodeScalarValue.split('a\u{1f600}e\u0301').map(scalar =>
          scalar.value()
        )
      ).toEqual([0x61, 0x1f600, 0x65, 0x301]);
    });

    it('must throw for a lone surrogate', () => {
      expect(() => UnicodeScalarValue.split('a\ud900z')).toThrow(
        new RangeError(`Invalid Unicode scalar value: ${String(0xd900)}`)
      );
    });
  });

  describe('join', () => {
    it('must round-trip through split', () => {
      const text = 'a\u{1f600}e\u0301';

      expect(UnicodeScalarValue.join(UnicodeScalarValue.split(text))).toBe(
        text
      );
    });
  });

  describe('isValid', () => {
    it.each([...INVALID_VALUES, NaN, Infinity])(
      "must return false for '%s'",
      value => {
        expect(UnicodeScalarValue.isValid(value)).toBe(false);
      }
    );

    it.each(VALID_VALUES)("must return true for '%s'", value => {
      expect(UnicodeScalarValue.isValid(value)).toBe(true);
    });
  });

  describe('increment', () => {
    it.each([
      [0x41, 0x42],
      [0xd7fe, 0xd7ff],
      [0xd7ff, 0xe000],
    ])('must increment %i to %i', (value, expected) => {
      expect(UnicodeScalarValue.of(value).increment().value()).toBe(expected);
    });

    it('must throw past U+10FFFF', () => {
      expect(() => UnicodeScalarValue.of(0x10ffff).increment()).toThrow(
        new RangeError(`Invalid Unicode scalar value: ${String(0x110000)}`)
      );
    });
  });

  describe('decrement', () => {
    it.each([
      [0x42, 0x41],
      [0xe001, 0xe000],
      [0xe000, 0xd7ff],
    ])('must decrement %i to %i', (value, expected) => {
      expect(UnicodeScalarValue.of(value).decrement().value()).toBe(expected);
    });

    it('must throw below U+0000', () => {
      expect(() => UnicodeScalarValue.of(0).decrement()).toThrow(
        new RangeError('Invalid Unicode scalar value: -1')
      );
    });
  });

  describe('Discrete', () => {
    it('must satisfy the trait', () => {
      expectTypeOf<UnicodeScalarValue>().toExtend<
        Discrete<UnicodeScalarValue>
      >();
    });

    it('must skip the surrogate block', () => {
      expect(UnicodeScalarValue.of(0xd7ff)[Discrete.successor]().value()).toBe(
        0xe000
      );
      expect(
        UnicodeScalarValue.of(0xe000)[Discrete.predecessor]().value()
      ).toBe(0xd7ff);
    });
  });

  describe('isAscii', () => {
    it.each([
      [true, 0x7f],
      [false, 0x80],
    ])("must return %s for '%i'", (expected, value) => {
      expect(UnicodeScalarValue.of(value).isAscii()).toBe(expected);
    });
  });

  describe('category', () => {
    it.each([
      ['L', 0x41],
      ['S', 0x1f600],
      ['C', 0xe000],
    ])("must return '%s' for %i", (expected, value) => {
      expect(UnicodeScalarValue.of(value).category()).toBe(expected);
    });
  });

  describe('notation', () => {
    it.each([
      [0x41, 'U+0041'],
      [0x1f600, 'U+1F600'],
    ])("must format %i as '%s'", (value, expected) => {
      expect(UnicodeScalarValue.of(value).notation()).toBe(expected);
    });
  });

  describe('compareTo', () => {
    it.each([
      [-1, 1, 2],
      [0, 2, 2],
      [1, 2, 1],
    ])("must return '%i' for compareTo(%i, %i)", (expected, a, b) => {
      expect(UnicodeScalarValue.of(a).compareTo(UnicodeScalarValue.of(b))).toBe(
        expected
      );
    });
  });

  describe('equals', () => {
    it.each([
      [true, 2, 2],
      [false, 1, 2],
    ])('must return %s for %i.equals(%i)', (expected, a, b) => {
      expect(UnicodeScalarValue.of(a).equals(UnicodeScalarValue.of(b))).toBe(
        expected
      );
    });
  });

  describe('toString', () => {
    it.each([
      [0x41, 'A'],
      [0x1f600, '😀'],
    ])("must stringify %i as '%s'", (value, expected) => {
      expect(UnicodeScalarValue.of(value).toString()).toBe(expected);
    });
  });
});
