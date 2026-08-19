import { describe, expect, it } from "vitest";

import { analyzePixels } from "./image-analyzer.js";

function pixels(red: number, green: number, blue: number): Uint8ClampedArray {
  const data = new Uint8ClampedArray(4 * 64);
  for (let index = 0; index < data.length; index += 4) {
    data[index] = red;
    data[index + 1] = green;
    data[index + 2] = blue;
    data[index + 3] = 255;
  }
  return data;
}

describe("analyzePixels", () => {
  it("selects a light reading mode for a bright source", () => {
    const result = analyzePixels(pixels(238, 231, 218));
    expect(result.mode).toBe("light");
    expect(result.palette.background).toMatch(/^#[0-9A-F]{6}$/);
  });

  it("selects a dark reading mode for a dark source", () => {
    const result = analyzePixels(pixels(18, 29, 43));
    expect(result.mode).toBe("dark");
    expect(result.palette.textPrimary).not.toBe(result.palette.background);
  });

  it("rejects transparent images", () => {
    expect(() => analyzePixels(new Uint8ClampedArray(64))).toThrow();
  });
});
