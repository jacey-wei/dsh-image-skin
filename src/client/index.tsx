import type { ClientContext } from "@deepseek-ai/dsh-client-runtime/client";
import type {} from "@deepseek-ai/dsh-client-locale/client";
import type {} from "@deepseek-ai/dsh-client-ui-settings/client";
import type { BoundActions } from "@deepseek-ai/dsh-client-ui-slots";
import type { ThemePreference } from "@deepseek-ai/dsh-client-ui-theme/client";
import type {} from "@deepseek-ai/dsh-client-ui-theme/client";

import "./studio.css";
import {
  DEFAULT_IMAGE_SKIN_SETTINGS,
  type ImageSkinSettings,
} from "../skin-settings.js";
import { analyzeImage } from "./image-analyzer.js";
import {
  ImageSkinStudio,
  type ImageSkinInjected,
} from "./ImageSkinStudio.js";
import { en, NS, type ImageSkinKey, zh } from "./locales.js";
import {
  browserSkinStorage,
  deleteImageAsset,
  loadImageAsset,
  loadImageSkinSettings,
  saveImageAsset,
  saveImageSkinSettings,
} from "./persistence.js";
import { createSkinRuntime } from "./skin-runtime.js";
import { createImageSkinStore, type SkinStatus } from "./store.js";
import { buildSkinTokenOverrides } from "./theme-tokens.js";

declare module "@deepseek-ai/dsh-client-ui-slots" {
  interface LocaleNamespaceMap {
    "dsh.image-skin": ImageSkinKey;
  }
}

const PLUGIN_ID = "dsh-image-skin";
const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

type ImageSkinActions = BoundActions<ReturnType<typeof createImageSkinStore>>;

export const inject = ["slots", "locale", "theme"];

function cloneSettings(settings: ImageSkinSettings): ImageSkinSettings {
  return structuredClone(settings);
}

function newAssetId(): string {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function apply(ctx: ClientContext): void {
  const storage = browserSkinStorage();
  let committedSettings = loadImageSkinSettings(storage);
  let currentSettings = cloneSettings(committedSettings);
  let imageUrl: string | null = null;
  let objectUrl: string | null = null;
  let actions: ImageSkinActions | undefined;
  let releaseOverride: () => void = () => {};
  const originalPreference: ThemePreference = ctx.theme.getTheme().preference;
  const runtime = createSkinRuntime();
  const store = createImageSkinStore(currentSettings);

  const setStatus = (status: SkinStatus, error: string | null = null) => {
    actions?.setStatus(status, error);
  };

  const syncStore = () => {
    actions?.syncSettings(currentSettings);
    actions?.syncImageUrl(imageUrl);
  };

  const replaceObjectUrl = (blob: Blob | null) => {
    if (objectUrl !== null) URL.revokeObjectURL(objectUrl);
    objectUrl = blob === null ? null : URL.createObjectURL(blob);
    imageUrl = objectUrl;
    syncStore();
  };

  const clearPreview = () => {
    releaseOverride();
    releaseOverride = () => {};
    runtime.clear();
  };

  const applyPreview = () => {
    clearPreview();
    if (!currentSettings.enabled || imageUrl === null) return;
    releaseOverride = ctx.theme.overrideTokens(
      PLUGIN_ID,
      buildSkinTokenOverrides(currentSettings),
    );
    runtime.apply(currentSettings, imageUrl);
    ctx.theme.setTheme(currentSettings.mode);
  };

  const updateSettings = (patch: Partial<ImageSkinSettings>) => {
    currentSettings = { ...currentSettings, ...patch };
    syncStore();
    applyPreview();
    setStatus("preview");
  };

  const uploadImage = async (file: File) => {
    if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
      setStatus("error", "请选择 PNG、JPEG 或 WebP 图片");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setStatus("error", "图片不能超过 12 MB");
      return;
    }

    setStatus("analyzing");
    try {
      const analysis = await analyzeImage(file);
      const assetId = newAssetId();
      await saveImageAsset(assetId, file);
      const previousDraftId = currentSettings.assetId;
      if (
        previousDraftId !== null &&
        previousDraftId !== committedSettings.assetId
      ) {
        await deleteImageAsset(previousDraftId).catch(() => undefined);
      }
      currentSettings = {
        ...currentSettings,
        enabled: true,
        assetId,
        imageName: file.name,
        mode: analysis.mode,
        palette: analysis.palette,
      };
      replaceObjectUrl(file);
      applyPreview();
      syncStore();
      setStatus("preview");
    } catch (error) {
      setStatus("error", error instanceof Error ? error.message : "无法处理图片");
    }
  };

  const applySkin = async () => {
    if (currentSettings.assetId === null || imageUrl === null) return;
    setStatus("applying");
    try {
      const previousId = committedSettings.assetId;
      currentSettings = { ...currentSettings, enabled: true };
      if (!saveImageSkinSettings(storage, currentSettings)) {
        throw new Error("浏览器无法保存设置，当前预览仍然有效");
      }
      committedSettings = cloneSettings(currentSettings);
      syncStore();
      applyPreview();
      if (previousId !== null && previousId !== currentSettings.assetId) {
        await deleteImageAsset(previousId).catch(() => undefined);
      }
      setStatus("active");
    } catch (error) {
      setStatus("error", error instanceof Error ? error.message : "保存失败");
    }
  };

  const resetSkin = async () => {
    setStatus("applying");
    const assetIds = new Set(
      [currentSettings.assetId, committedSettings.assetId].filter(
        (id): id is string => id !== null,
      ),
    );
    clearPreview();
    replaceObjectUrl(null);
    ctx.theme.setTheme(originalPreference);
    currentSettings = cloneSettings(DEFAULT_IMAGE_SKIN_SETTINGS);
    committedSettings = cloneSettings(DEFAULT_IMAGE_SKIN_SETTINGS);
    saveImageSkinSettings(storage, committedSettings);
    syncStore();
    await Promise.all(
      [...assetIds].map((id) => deleteImageAsset(id).catch(() => undefined)),
    );
    setStatus("idle");
  };

  const hydrate = async () => {
    if (!committedSettings.enabled || committedSettings.assetId === null) {
      setStatus("idle");
      return;
    }
    setStatus("loading");
    try {
      const blob = await loadImageAsset(committedSettings.assetId);
      if (blob === undefined) throw new Error("找不到已保存的底图，请重新上传");
      replaceObjectUrl(blob);
      applyPreview();
      setStatus("active");
    } catch (error) {
      clearPreview();
      setStatus("error", error instanceof Error ? error.message : "恢复皮肤失败");
    }
  };

  ctx.effect(
    () => ctx.locale.register(NS, { zh, en }),
    "dsh-image-skin: dictionaries",
  );

  ctx.effect(() => {
    void hydrate();
    return () => {
      clearPreview();
      replaceObjectUrl(null);
      ctx.theme.setTheme(originalPreference);
    };
  }, "dsh-image-skin: runtime");

  const injectProps = (bound: ImageSkinActions): ImageSkinInjected => {
    actions = bound;
    syncStore();
    if (imageUrl !== null && currentSettings.enabled) setStatus("active");
    return { applySkin, resetSkin, updateSettings, uploadImage };
  };

  ctx.slots.inject("settings.section", () =>
    ctx.slots.register(
      {
        name: "settings.section",
        id: PLUGIN_ID,
        order: 5,
        label: () => ctx.locale.bind(NS)("nav"),
        store,
        locale: NS,
        inject: injectProps,
      },
      ImageSkinStudio,
    ),
  );
}
