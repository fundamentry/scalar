import { IntegerScalar } from './IntegerScalar.js';

export class NonNegativeInteger extends IntegerScalar<NonNegativeInteger> {
  protected override readonly kind = 'nonNegativeInteger';

  static of(this: void, value: number): NonNegativeInteger {
    if (!NonNegativeInteger.isValid(value))
      throw new RangeError(
        `Invalid non-negative integer value: ${String(value)}`
      );

    return new NonNegativeInteger(value);
  }

  static isValid(this: void, value: number): boolean {
    return Number.isSafeInteger(value) && value >= 0;
  }

  protected override with(value: number): NonNegativeInteger {
    return NonNegativeInteger.of(value);
  }
}
