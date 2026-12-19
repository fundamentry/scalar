import { CharacterScalar } from './CharacterScalar.js';

export class Surrogate extends CharacterScalar<Surrogate> {
  protected override readonly kind = 'surrogate';

  static of(this: void, value: number): Surrogate {
    if (!Surrogate.isValid(value))
      throw new RangeError(`Invalid surrogate value: ${String(value)}`);

    return new Surrogate(value);
  }

  static unpaired(this: void, text: string): Surrogate[] {
    return Array.from(text)
      .filter(item => !item.isWellFormed())
      .map(item => Surrogate.of(item.charCodeAt(0)));
  }

  static isValid(this: void, value: number): boolean {
    return Number.isInteger(value) && value >= 0xd800 && value <= 0xdfff;
  }

  isHigh(): boolean {
    return this.value() <= 0xdbff;
  }

  isLow(): boolean {
    return !this.isHigh();
  }

  protected override with(value: number): Surrogate {
    return Surrogate.of(value);
  }
}
