import { defineStore } from "@deepseek-ai/dsh-client-runtime/client";

import {
  DEFAULT_IMAGE_SKIN_SETTINGS,
  type ImageSkinSettings,
} from "../skin-settings.js";

export type SkinStatus =
  | "idle"
  | "loading"
  | "analyzing"
  | "preview"
  | "applying"
  | "active"
  | "error";

export interface ImageSkinState {
  error: string | null;
  imageUrl: string | null;
  settings: ImageSkinSettings;
  status: SkinStatus;
}

export function createImageSkinStore(
  initialSettings = DEFAULT_IMAGE_SKIN_SETTINGS,
) {
  return defineStore({
    init: (): ImageSkinState => ({
      error: null,
      imageUrl: null,
      settings: structuredClone(initialSettings),
      status: initialSettings.enabled ? "loading" : "idle",
    }),
    actions: {
      syncSettings: (draft, settings: ImageSkinSettings) => {
        draft.settings = structuredClone(settings);
      },
      syncImageUrl: (draft, imageUrl: string | null) => {
        draft.imageUrl = imageUrl;
      },
      setStatus: (draft, status: SkinStatus, error: string | null = null) => {
        draft.status = status;
        draft.error = error;
      },
    },
  });
}
