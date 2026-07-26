import { shuffle, type RandomSource } from "@lucid-softworks/array-shuffle";
import { invariant } from "@lucid-softworks/invariant";

/** Selects up to `size` unique positions in randomized order. */
export function sampleSize<TValue>(
  values: readonly TValue[],
  size: number,
  random?: RandomSource,
): TValue[] {
  invariant(
    Number.isInteger(size) && size >= 0,
    "sample size must be a non-negative integer",
  );
  const shuffled =
    random === undefined ? shuffle(values) : shuffle(values, random);
  return shuffled.slice(0, Math.min(size, values.length));
}
