import { describe, expect, it } from "vitest";

import { DEFAULT_IMAGE_SKIN_SETTINGS } from "../skin-settings.js";
import {
  IMAGE_SKIN_STORAGE_KEY,
  loadImageSkinSettings,
  saveImageSkinSettings,
  type SkinMetadataStorage,
} from "./persistence.js";

function memoryStorage(): SkinMetadataStorage & { values: Map<string, string> } {
  const values = new Map<string, string>();
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
  };
}

describe("image skin metadata persistence", () => {
  it("round trips settings without storing image bytes", () => {
    const storage = memoryStorage();
    const settings = { ...DEFAULT_IMAGE_SKIN_SETTINGS, enabled: true, assetId: "asset-1" };
    expect(saveImageSkinSettings(storage, settings)).toBe(true);
    expect(loadImageSkinSettings(storage)).toEqual(settings);
    expect(storage.values.get(IMAGE_SKIN_STORAGE_KEY)).not.toContain("data:image");
  });

  it("falls back for corrupt data", () => {
    const storage = memoryStorage();
    storage.setItem(IMAGE_SKIN_STORAGE_KEY, "not-json");
    expect(loadImageSkinSettings(storage)).toEqual(DEFAULT_IMAGE_SKIN_SETTINGS);
  });
});
