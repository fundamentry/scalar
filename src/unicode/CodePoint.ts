import { CharacterScalar } from './CharacterScalar.js';
import { Surrogate } from './Surrogate.js';
import { UnicodeScalarValue } from './UnicodeScalarValue.js';

export namespace CodePoint {
  export type Category = CharacterScalar.Category;
}

export class CodePoint extends CharacterScalar<CodePoint> {
  protected override readonly kind = 'codePoint';

  static of(this: void, value: number): CodePoint;

  static of(this: void, character: string): CodePoint;

  static of(this: void, value: number | string): CodePoint {
    const codePoint =
      typeof value === 'string' ? CodePoint.fromCharacter(value) : value;

    if (!CodePoint.isValid(codePoint))
      throw new RangeError(`Invalid code point value: ${String(codePoint)}`);

    return new CodePoint(codePoint);
  }

  static split(this: void, text: string): CodePoint[] {
    return CodePoint.codePoints(text).map(value => CodePoint.of(value));
  }

  static isValid(this: void, value: number): boolean {
    return Number.isInteger(value) && value >= 0 && value <= 0x10ffff;
  }

  static isSurrogate(this: void, value: number): boolean {
    return Surrogate.isValid(value);
  }

  isSurrogate(): boolean {
    return Surrogate.isValid(this.value());
  }

  isUnicodeScalarValue(): boolean {
    return UnicodeScalarValue.isValid(this.value());
  }

  protected override with(value: number): CodePoint {
    return CodePoint.of(value);
  }
}
