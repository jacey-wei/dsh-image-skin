import { describe, expect, it } from "vitest";

import {
  decodeImageSkinSettings,
  DEFAULT_IMAGE_SKIN_SETTINGS,
} from "./skin-settings.js";

describe("decodeImageSkinSettings", () => {
  it("accepts a valid versioned settings object", () => {
    expect(decodeImageSkinSettings(DEFAULT_IMAGE_SKIN_SETTINGS)).toEqual(
      DEFAULT_IMAGE_SKIN_SETTINGS,
    );
  });

  it("clamps numeric values and rejects invalid palettes", () => {
    const clamped = decodeImageSkinSettings({
      ...DEFAULT_IMAGE_SKIN_SETTINGS,
      blurPx: 999,
      focalX: -4,
    });
    expect(clamped?.blurPx).toBe(40);
    expect(clamped?.focalX).toBe(0);
    expect(
      decodeImageSkinSettings({
        ...DEFAULT_IMAGE_SKIN_SETTINGS,
        palette: { ...DEFAULT_IMAGE_SKIN_SETTINGS.palette, accent: "red" },
      }),
    ).toBeUndefined();
  });
});
