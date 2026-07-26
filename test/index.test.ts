import { describe, expect, it, vi } from "vitest";

import { sampleSize } from "../src/index.js";

describe("sampleSize", () => {
  it("returns the requested number of unique positions", () => {
    const random = vi.fn<() => number>(() => 0);
    expect(sampleSize([1, 2, 3], 2, random)).toEqual([2, 3]);
  });

  it("caps the result to input length and supports zero", () => {
    expect(sampleSize([1], 3, () => 0)).toEqual([1]);
    expect(sampleSize([1, 2], 0, () => 0)).toEqual([]);
  });

  it("uses the default random source when omitted", () => {
    const spy = vi.spyOn(Math, "random").mockReturnValue(0);
    expect(sampleSize([1, 2], 1)).toEqual([2]);
    spy.mockRestore();
  });

  it.each([-1, 1.5, Number.NaN])("rejects the invalid size %s", (size) => {
    expect(() => sampleSize([], size)).toThrow(
      "sample size must be a non-negative integer",
    );
  });
});
