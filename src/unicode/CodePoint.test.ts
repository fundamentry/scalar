import { describe, expect, expectTypeOf, it } from 'vitest';

import { Discrete } from '@fundamentry/trait';

import { CodePoint } from './CodePoint.js';

const INVALID_VALUES = [1.5, -1, 0x10ffff + 1];

const VALID_VALUES = [0, 0x41, 0xd800, 0xdfff, 0x10ffff];

describe('CodePoint', () => {
  describe('of', () => {
    describe('given a number', () => {
      it.each(INVALID_VALUES)("must throw for '%s'", value => {
        expect(() => CodePoint.of(value)).toThrow(
          new RangeError(`Invalid code point value: ${String(value)}`)
        );
      });

      it.each(VALID_VALUES)("must accept '%s'", value => {
        expect(CodePoint.of(value).value()).toBe(value);
      });
    });

    describe('given a character', () => {
      it.each(['', 'ab', 'é', '👨‍👩‍👧‍👦', '\ud800a', 'a\ud800', '😀a'])(
        "must throw for '%s'",
        character => {
          expect(() => CodePoint.of(character)).toThrow(
            new RangeError(
              `Invalid character value: ${JSON.stringify(character)}`
            )
          );
        }
      );

      it('must accept a lone surrogate', () => {
        expect(CodePoint.of('\ud800').value()).toBe(0xd800);
      });

      it.each([
        ['A', 0x41],
        ['😀', 0x1f600],
      ])("must accept '%s'", (character, expected) => {
        expect(CodePoint.of(character).value()).toBe(expected);
      });
    });
  });

  describe('split', () => {
    it('must return an empty array for an empty string', () => {
      expect(CodePoint.split('')).toEqual([]);
    });

    it('must return the code points in order', () => {
      expect(
        CodePoint.split('a\u{1f600}é').map(codePoint => codePoint.value())
      ).toEqual([0x61, 0x1f600, 0x65, 0x301]);
    });

    it('must keep lone surrogates', () => {
      expect(
        CodePoint.split('a\ud900z').map(codePoint => codePoint.value())
      ).toEqual([0x61, 0xd900, 0x7a]);
    });

    it('must keep a reversed pair as two surrogates', () => {
      expect(
        CodePoint.split('\ude00\ud83d').map(codePoint => codePoint.value())
      ).toEqual([0xde00, 0xd83d]);
    });
  });

  describe('join', () => {
    it('must return an empty string for no code points', () => {
      expect(CodePoint.join([])).toBe('');
    });

    it.each(['a\u{1f600}e\u0301', 'a\ud900z'])(
      "must round-trip '%s' through split",
      text => {
        expect(CodePoint.join(CodePoint.split(text))).toBe(text);
      }
    );
  });

  describe('isValid', () => {
    it.each([...INVALID_VALUES, NaN, Infinity])(
      "must return false for '%s'",
      value => {
        expect(CodePoint.isValid(value)).toBe(false);
      }
    );

    it.each(VALID_VALUES)("must return true for '%s'", value => {
      expect(CodePoint.isValid(value)).toBe(true);
    });
  });

  describe('isSurrogate', () => {
    it.each([0xd800, 0xdbff, 0xdc00, 0xdfff])(
      "must return true for '%s'",
      value => {
        expect(CodePoint.isSurrogate(value)).toBe(true);
      }
    );

    it.each([0xd7ff, 0xe000, 0x41, 0xd800 + 0.5, -0xd800])(
      "must return false for '%s'",
      value => {
        expect(CodePoint.isSurrogate(value)).toBe(false);
      }
    );
  });

  describe('isSurrogate (instance)', () => {
    it.each([
      [false, 0xd7ff],
      [true, 0xd800],
      [true, 0xdfff],
      [false, 0xe000],
    ])("must return %s for '%i'", (expected, value) => {
      expect(CodePoint.of(value).isSurrogate()).toBe(expected);
    });
  });

  describe('isUnicodeScalarValue', () => {
    it.each([
      [true, 0],
      [true, 0xd7ff],
      [false, 0xd800],
      [false, 0xdfff],
      [true, 0xe000],
      [true, 0x10ffff],
    ])("must return %s for '%i'", (expected, value) => {
      expect(CodePoint.of(value).isUnicodeScalarValue()).toBe(expected);
    });
  });

  describe('isAscii', () => {
    it.each([
      [true, 0],
      [true, 0x7f],
      [false, 0x80],
      [false, 0x1f600],
    ])("must return %s for '%i'", (expected, value) => {
      expect(CodePoint.of(value).isAscii()).toBe(expected);
    });
  });

  describe('category', () => {
    it.each([
      ['L', 0x41],
      ['L', 0x4e2d],
      ['M', 0x301],
      ['N', 0x37],
      ['N', 0x2163],
      ['P', 0x21],
      ['P', 0x3001],
      ['S', 0x2665],
      ['S', 0x1f600],
      ['Z', 0x20],
      ['Z', 0x2028],
      ['C', 0],
      ['C', 0x200b],
      ['C', 0xd800],
      ['C', 0xe000],
      ['C', 0x10ffff],
    ])("must return '%s' for %i", (expected, value) => {
      expect(CodePoint.of(value).category()).toBe(expected);
    });
  });

  describe('notation', () => {
    it.each([
      [0, 'U+0000'],
      [0x41, 'U+0041'],
      [0x301, 'U+0301'],
      [0x2665, 'U+2665'],
      [0xd800, 'U+D800'],
      [0x1f600, 'U+1F600'],
      [0x10ffff, 'U+10FFFF'],
    ])("must format %i as '%s'", (value, expected) => {
      expect(CodePoint.of(value).notation()).toBe(expected);
    });
  });

  describe('value', () => {
    it('must return the wrapped integer', () => {
      expect(CodePoint.of(0x41).value()).toBe(0x41);
    });

    it('must normalise -0 to 0', () => {
      expect(CodePoint.of(-0).value()).toBe(0);
    });
  });

  describe('compareTo', () => {
    it.each([
      [-1, 1, 2],
      [0, 2, 2],
      [1, 2, 1],
    ])("must return '%i' for compareTo(%i, %i)", (expected, a, b) => {
      expect(CodePoint.of(a).compareTo(CodePoint.of(b))).toBe(expected);
    });
  });

  describe('equals', () => {
    it.each([
      [true, 2, 2],
      [false, 1, 2],
    ])('must return %s for %i.equals(%i)', (expected, a, b) => {
      expect(CodePoint.of(a).equals(CodePoint.of(b))).toBe(expected);
    });
  });

  describe('increment', () => {
    it.each([
      [0x41, 0x42],
      [0xd7ff, 0xd800],
      [0xdfff, 0xe000],
    ])('must increment %i to %i', (value, expected) => {
      expect(CodePoint.of(value).increment().value()).toBe(expected);
    });

    it('must throw past U+10FFFF', () => {
      expect(() => CodePoint.of(0x10ffff).increment()).toThrow(
        new RangeError(`Invalid code point value: ${String(0x110000)}`)
      );
    });
  });

  describe('decrement', () => {
    it.each([
      [0x42, 0x41],
      [0xe000, 0xdfff],
      [0xd800, 0xd7ff],
    ])('must decrement %i to %i', (value, expected) => {
      expect(CodePoint.of(value).decrement().value()).toBe(expected);
    });

    it('must throw below U+0000', () => {
      expect(() => CodePoint.of(0).decrement()).toThrow(
        new RangeError('Invalid code point value: -1')
      );
    });
  });

  describe('Discrete', () => {
    it('must satisfy the trait', () => {
      expectTypeOf<CodePoint>().toExtend<Discrete<CodePoint>>();
    });

    it('must step like increment and decrement', () => {
      const codePoint = CodePoint.of(0x41);

      expect(codePoint[Discrete.successor]().value()).toBe(0x42);
      expect(codePoint[Discrete.predecessor]().value()).toBe(0x40);
    });
  });

  describe('toString', () => {
    it.each([
      [0x41, 'A'],
      [0x1f600, '😀'],
      [0xd900, '\ud900'],
    ])("must stringify %i as '%s'", (value, expected) => {
      expect(CodePoint.of(value).toString()).toBe(expected);
    });
  });
});
