import { describe, expect, it } from 'vitest';

import { Surrogate } from './Surrogate.js';

const INVALID_VALUES = [0xd7ff, 0xe000, 0x41, 0xd800 + 0.5, -0xd800, 0x1f600];

const VALID_VALUES = [0xd800, 0xdbff, 0xdc00, 0xdfff];

describe('Surrogate', () => {
  describe('of', () => {
    it.each(INVALID_VALUES)("must throw for '%s'", value => {
      expect(() => Surrogate.of(value)).toThrow(
        new RangeError(`Invalid surrogate value: ${String(value)}`)
      );
    });

    it.each(VALID_VALUES)("must accept '%s'", value => {
      expect(Surrogate.of(value).value()).toBe(value);
    });
  });

  describe('unpaired', () => {
    it('must return an empty array for an empty string', () => {
      expect(Surrogate.unpaired('')).toEqual([]);
    });

    it('must return an empty array for a well-formed string', () => {
      expect(Surrogate.unpaired('a\u{1f600}é')).toEqual([]);
    });

    it('must return the unpaired surrogates in order', () => {
      expect(
        Surrogate.unpaired('\udc00a😀\ud900z\ud800').map(surrogate =>
          surrogate.value()
        )
      ).toEqual([0xdc00, 0xd900, 0xd800]);
    });

    it('must treat a reversed pair as two unpaired surrogates', () => {
      expect(
        Surrogate.unpaired('\ude00\ud83d').map(surrogate => surrogate.value())
      ).toEqual([0xde00, 0xd83d]);
    });
  });

  describe('join', () => {
    it('must join a high and a low surrogate into a pair', () => {
      expect(Surrogate.join([Surrogate.of(0xd83d), Surrogate.of(0xde00)])).toBe(
        '\u{1f600}'
      );
    });
  });

  describe('isValid', () => {
    it.each([...INVALID_VALUES, NaN, Infinity])(
      "must return false for '%s'",
      value => {
        expect(Surrogate.isValid(value)).toBe(false);
      }
    );

    it.each(VALID_VALUES)("must return true for '%s'", value => {
      expect(Surrogate.isValid(value)).toBe(true);
    });
  });

  describe('isHigh and isLow', () => {
    it.each([
      [0xd800, true],
      [0xdbff, true],
      [0xdc00, false],
      [0xdfff, false],
    ])('must classify %i as high: %s', (value, high) => {
      const surrogate = Surrogate.of(value);

      expect(surrogate.isHigh()).toBe(high);
      expect(surrogate.isLow()).toBe(!high);
    });
  });

  describe('notation', () => {
    it.each([
      [0xd800, 'U+D800'],
      [0xd900, 'U+D900'],
      [0xdfff, 'U+DFFF'],
    ])("must format %i as '%s'", (value, expected) => {
      expect(Surrogate.of(value).notation()).toBe(expected);
    });
  });

  describe('compareTo', () => {
    it.each([
      [-1, 0xd800, 0xd801],
      [0, 0xd800, 0xd800],
      [1, 0xd801, 0xd800],
    ])("must return '%i' for compareTo(%i, %i)", (expected, a, b) => {
      expect(Surrogate.of(a).compareTo(Surrogate.of(b))).toBe(expected);
    });
  });

  describe('equals', () => {
    it.each([
      [true, 0xd800, 0xd800],
      [false, 0xd800, 0xdc00],
    ])('must return %s for %i.equals(%i)', (expected, a, b) => {
      expect(Surrogate.of(a).equals(Surrogate.of(b))).toBe(expected);
    });
  });

  describe('increment and decrement', () => {
    it('must step within the surrogate block', () => {
      expect(Surrogate.of(0xdbff).increment().value()).toBe(0xdc00);
      expect(Surrogate.of(0xdc00).decrement().value()).toBe(0xdbff);
    });

    it('must throw past the block', () => {
      expect(() => Surrogate.of(0xdfff).increment()).toThrow(
        new RangeError(`Invalid surrogate value: ${String(0xe000)}`)
      );
      expect(() => Surrogate.of(0xd800).decrement()).toThrow(
        new RangeError(`Invalid surrogate value: ${String(0xd7ff)}`)
      );
    });
  });

  describe('category', () => {
    it("must return 'C'", () => {
      expect(Surrogate.of(0xd800).category()).toBe('C');
    });
  });

  describe('toString', () => {
    it('must return the lone code unit', () => {
      const text = Surrogate.of(0xd900).toString();

      expect(text).toBe('\ud900');
      expect(text.isWellFormed()).toBe(false);
    });
  });
});
