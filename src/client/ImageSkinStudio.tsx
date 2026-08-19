import type { PropsLocale, PropsRuntime, PropsStore } from "@deepseek-ai/dsh-client-ui-slots";
import * as React from "react";

import type { ImageSkinSettings } from "../skin-settings.js";
import type { createImageSkinStore } from "./store.js";

export interface ImageSkinInjected {
  applySkin: () => Promise<void>;
  resetSkin: () => Promise<void>;
  updateSettings: (patch: Partial<ImageSkinSettings>) => void;
  uploadImage: (file: File) => Promise<void>;
}

type ImageSkinProps = PropsRuntime<"settings.section"> &
  PropsStore<ReturnType<typeof createImageSkinStore>> &
  PropsLocale<"dsh.image-skin"> &
  ImageSkinInjected;

function RangeControl({
  label,
  max,
  min,
  onChange,
  step,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step: number;
  value: number;
}) {
  return (
    <label data-skin-range>
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.currentTarget.value))}
      />
      <output>{step < 1 ? `${Math.round(value * 100)}%` : `${value}px`}</output>
    </label>
  );
}

export function ImageSkinStudio({
  applySkin,
  resetSkin,
  t,
  updateSettings,
  uploadImage,
  useStore,
}: ImageSkinProps) {
  const error = useStore((state) => state.error);
  const imageUrl = useStore((state) => state.imageUrl);
  const settings = useStore((state) => state.settings);
  const status = useStore((state) => state.status);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const busy = status === "analyzing" || status === "applying" || status === "loading";

  const chooseFile = () => inputRef.current?.click();
  const handleFile = (file: File | undefined) => {
    if (file !== undefined) void uploadImage(file);
  };

  return (
    <div data-image-skin-studio>
      <header data-skin-header>
        <div>
          <h2>{t("title")}</h2>
          <p>{t("description")}</p>
        </div>
        <button data-skin-button data-variant="secondary" type="button" onClick={() => void resetSkin()}>
          {t("action.reset")}
        </button>
      </header>

      <section data-skin-section>
        <div data-skin-heading>
          <h3>{t("upload.title")}</h3>
          <p>{t("upload.description")}</p>
        </div>
        <input
          ref={inputRef}
          hidden
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            handleFile(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
        {imageUrl === null ? (
          <button data-skin-dropzone type="button" disabled={busy} onClick={chooseFile}>
            <span aria-hidden="true">＋</span>
            {t("upload.empty")}
          </button>
        ) : (
          <div data-skin-preview>
            <img
              alt={t("preview.alt")}
              src={imageUrl}
              style={{ objectPosition: `${settings.focalX * 100}% ${settings.focalY * 100}%` }}
            />
            <button data-skin-button type="button" disabled={busy} onClick={chooseFile}>
              {t("upload.replace")}
            </button>
          </div>
        )}
      </section>

      {imageUrl !== null && (
        <>
          <section data-skin-section>
            <div data-skin-heading><h3>{t("control.title")}</h3></div>
            <div data-skin-controls>
              <div data-skin-setting-row>
                <span>{t("control.subjectSide")}</span>
                <div data-skin-segmented>
                  {(["left", "right"] as const).map((side) => (
                    <button
                      key={side}
                      aria-pressed={settings.subjectSide === side}
                      data-selected={settings.subjectSide === side ? "true" : "false"}
                      type="button"
                      onClick={() => updateSettings({
                        subjectSide: side,
                        focalX: side === "right" ? 0.82 : 0.18,
                      })}
                    >
                      {t(`control.${side}`)}
                    </button>
                  ))}
                </div>
              </div>
              <div data-skin-setting-row>
                <span>{t("control.mode")}</span>
                <div data-skin-segmented>
                  {(["light", "dark"] as const).map((mode) => (
                    <button
                      key={mode}
                      aria-pressed={settings.mode === mode}
                      data-selected={settings.mode === mode ? "true" : "false"}
                      type="button"
                      onClick={() => updateSettings({ mode })}
                    >
                      {t(`mode.${mode}`)}
                    </button>
                  ))}
                </div>
              </div>
              <RangeControl label={t("control.focalX")} min={0} max={1} step={0.01} value={settings.focalX} onChange={(focalX) => updateSettings({ focalX })} />
              <RangeControl label={t("control.focalY")} min={0} max={1} step={0.01} value={settings.focalY} onChange={(focalY) => updateSettings({ focalY })} />
              <RangeControl label={t("control.glass")} min={0} max={40} step={1} value={settings.blurPx} onChange={(blurPx) => updateSettings({ blurPx })} />
              <RangeControl label={t("control.veil")} min={0} max={0.65} step={0.01} value={settings.readingVeilOpacity} onChange={(readingVeilOpacity) => updateSettings({ readingVeilOpacity })} />
            </div>
          </section>

          <section data-skin-section>
            <div data-skin-heading><h3>{t("palette.title")}</h3></div>
            <div data-skin-palette aria-label={t("palette.title")}>
              {Object.entries(settings.palette).map(([name, color]) => (
                <span key={name} title={`${name}: ${color}`} style={{ backgroundColor: color }} />
              ))}
            </div>
          </section>
        </>
      )}

      <footer data-skin-footer>
        <p aria-live="polite" data-status={status}>
          {status === "error" ? `${t("status.error")}：${error ?? ""}` : t(`status.${status}`)}
        </p>
        <button
          data-skin-button
          data-variant="primary"
          type="button"
          disabled={imageUrl === null || busy}
          onClick={() => void applySkin()}
        >
          {t("action.apply")}
        </button>
      </footer>
    </div>
  );
}
