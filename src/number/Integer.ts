import { IntegerScalar } from './IntegerScalar.js';

export class Integer extends IntegerScalar<Integer> {
  protected override readonly kind = 'integer';

  static of(this: void, value: number): Integer {
    if (!Number.isSafeInteger(value))
      throw new RangeError(`Invalid integer value: ${String(value)}`);

    return new Integer(value);
  }

  protected override with(value: number): Integer {
    return Integer.of(value);
  }
}
