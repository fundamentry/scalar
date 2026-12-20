import { CharacterScalar } from './CharacterScalar.js';
import { Surrogate } from './Surrogate.js';

export class UnicodeScalarValue extends CharacterScalar<UnicodeScalarValue> {
  protected override readonly kind = 'unicodeScalarValue';

  static of(this: void, value: number): UnicodeScalarValue;

  static of(this: void, character: string): UnicodeScalarValue;

  static of(this: void, value: number | string): UnicodeScalarValue {
    const scalar =
      typeof value === 'string'
        ? UnicodeScalarValue.fromCharacter(value)
        : value;

    if (!UnicodeScalarValue.isValid(scalar))
      throw new RangeError(`Invalid Unicode scalar value: ${String(scalar)}`);

    return new UnicodeScalarValue(scalar);
  }

  static split(this: void, text: string): UnicodeScalarValue[] {
    return UnicodeScalarValue.codePoints(text).map(value =>
      UnicodeScalarValue.of(value)
    );
  }

  static isValid(this: void, value: number): boolean {
    return (
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 0x10ffff &&
      !Surrogate.isValid(value)
    );
  }

  override increment(): UnicodeScalarValue {
    return this.with(this.value() === 0xd7ff ? 0xe000 : this.value() + 1);
  }

  override decrement(): UnicodeScalarValue {
    return this.with(this.value() === 0xe000 ? 0xd7ff : this.value() - 1);
  }

  protected override with(value: number): UnicodeScalarValue {
    return UnicodeScalarValue.of(value);
  }
}
