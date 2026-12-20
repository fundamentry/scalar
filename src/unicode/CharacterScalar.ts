import { IntegerScalar } from '#project/number';

export namespace CharacterScalar {
  export type Category = 'L' | 'M' | 'N' | 'P' | 'S' | 'Z' | 'C';
}

export abstract class CharacterScalar<
  S extends CharacterScalar<S>,
> extends IntegerScalar<S> {
  protected static fromCharacter(this: void, character: string): number {
    const codePoint = character.codePointAt(0);

    if (
      codePoint === undefined ||
      character.length !== (codePoint > 0xffff ? 2 : 1)
    )
      throw new RangeError(
        `Invalid character value: ${JSON.stringify(character)}`
      );

    return codePoint;
  }

  protected static codePoints(this: void, text: string): number[] {
    return [...text].map(character => CharacterScalar.fromCharacter(character));
  }

  static join<S extends CharacterScalar<S>>(
    this: void,
    characters: readonly S[]
  ): string {
    return characters.reduce(
      (text, character) => text + character.toString(),
      ''
    );
  }

  isAscii(): boolean {
    return this.value() <= 0x7f;
  }

  category(): CharacterScalar.Category {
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
