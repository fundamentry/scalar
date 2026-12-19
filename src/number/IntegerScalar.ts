import { Discrete } from '@fundamentry/trait';

import { NumericScalar } from './NumericScalar.js';

export abstract class IntegerScalar<S extends IntegerScalar<S>>
  extends NumericScalar<S>
  implements Discrete<S>
{
  protected abstract with(value: number): S;

  increment(): S {
    return this.with(this.value() + 1);
  }

  decrement(): S {
    return this.with(this.value() - 1);
  }

  [Discrete.successor](): S {
    return this.increment();
  }

  [Discrete.predecessor](): S {
    return this.decrement();
  }

  override toString(): string {
    return String(this.value());
  }
}
