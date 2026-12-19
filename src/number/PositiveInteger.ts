import { IntegerScalar } from './IntegerScalar.js';

export class PositiveInteger extends IntegerScalar<PositiveInteger> {
  protected override readonly kind = 'positiveInteger';

  static of(this: void, value: number): PositiveInteger {
    if (!PositiveInteger.isValid(value))
      throw new RangeError(`Invalid positive integer value: ${String(value)}`);

    return new PositiveInteger(value);
  }

  static isValid(this: void, value: number): boolean {
    return Number.isSafeInteger(value) && value >= 1;
  }

  protected override with(value: number): PositiveInteger {
    return PositiveInteger.of(value);
  }
}
