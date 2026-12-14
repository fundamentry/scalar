import { NumericScalar } from './NumericScalar.js';
import { Surrogate } from './Surrogate.js';

export namespace CodePoint {
  export type Category = 'L' | 'M' | 'N' | 'P' | 'S' | 'Z' | 'C';
}

export class CodePoint extends NumericScalar<CodePoint> {
  protected override readonly kind = 'codePoint';

  private static fromCharacter(this: void, character: string): number {
    const codePoint = character.codePointAt(0);

    if (codePoint === undefined || [...character].length !== 1)
      throw new RangeError(
        `Invalid character value: ${JSON.stringify(character)}`
      );

    return codePoint;
  }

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
    return Array.from(text, CodePoint.of);
  }

  static isValid(this: void, value: number): boolean {
    return (
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 0x10ffff &&
      !CodePoint.isSurrogate(value)
    );
  }

  static isSurrogate(this: void, value: number): boolean {
    return Surrogate.isValid(value);
  }

  isAscii(): boolean {
    return this.value() <= 0x7f;
  }

  category(): CodePoint.Category {
    const categories = ['L', 'M', 'N', 'P', 'S', 'Z'] as const;

    const character = this.toString();

    return (
      categories.find(category =>
        new RegExp(`^\\p{${category}}$`, 'u').test(character)
      ) ?? 'C'
    );
  }

  notation(): string {
    return `U+${this.value().toString(16).toUpperCase().padStart(4, '0')}`;
  }

  override toString(): string {
    return String.fromCodePoint(this.value());
  }
}
