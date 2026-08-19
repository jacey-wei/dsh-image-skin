export const SKIN_VERSION = 1 as const;

export type SkinMode = "light" | "dark";
export type SubjectSide = "left" | "right";

export interface SkinPalette {
  accent: string;
  background: string;
  border: string;
  card: string;
  sidebar: string;
  textPrimary: string;
  textSecondary: string;
  workspace: string;
}

export interface ImageSkinSettings {
  version: typeof SKIN_VERSION;
  enabled: boolean;
  assetId: string | null;
  imageName: string | null;
  mode: SkinMode;
  subjectSide: SubjectSide;
  focalX: number;
  focalY: number;
  reserveRatio: number;
  blurPx: number;
  workspaceOpacity: number;
  cardOpacity: number;
  sidebarOpacity: number;
  readingVeilOpacity: number;
  saturation: number;
  palette: SkinPalette;
}

export const DEFAULT_PALETTE: SkinPalette = {
  accent: "#6B7280",
  background: "#F3F1ED",
  border: "#FFFFFF",
  card: "#ECE9E3",
  sidebar: "#292725",
  textPrimary: "#262421",
  textSecondary: "#625E58",
  workspace: "#F3F1ED",
};

export const DEFAULT_IMAGE_SKIN_SETTINGS: ImageSkinSettings = {
  version: SKIN_VERSION,
  enabled: false,
  assetId: null,
  imageName: null,
  mode: "light",
  subjectSide: "right",
  focalX: 0.82,
  focalY: 0.44,
  reserveRatio: 0.34,
  blurPx: 26,
  workspaceOpacity: 0.62,
  cardOpacity: 0.74,
  sidebarOpacity: 0.82,
  readingVeilOpacity: 0.24,
  saturation: 0.86,
  palette: DEFAULT_PALETTE,
};

const HEX_COLOR = /^#[\dA-F]{6}$/i;

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR.test(value);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function numberIn(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
): number {
  return typeof value === "number" && Number.isFinite(value)
    ? clamp(value, min, max)
    : fallback;
}

function decodePalette(value: unknown): SkinPalette | undefined {
  if (value === null || typeof value !== "object") return undefined;
  const record = value as Record<string, unknown>;
  const keys = Object.keys(DEFAULT_PALETTE) as (keyof SkinPalette)[];
  if (!keys.every((key) => isHexColor(record[key]))) return undefined;
  return Object.fromEntries(
    keys.map((key) => [key, String(record[key]).toUpperCase()]),
  ) as unknown as SkinPalette;
}

export function decodeImageSkinSettings(
  value: unknown,
): ImageSkinSettings | undefined {
  if (value === null || typeof value !== "object") return undefined;
  const record = value as Record<string, unknown>;
  const palette = decodePalette(record.palette);
  if (record.version !== SKIN_VERSION || palette === undefined) return undefined;

  return {
    version: SKIN_VERSION,
    enabled: record.enabled === true,
    assetId: typeof record.assetId === "string" ? record.assetId : null,
    imageName: typeof record.imageName === "string" ? record.imageName : null,
    mode: record.mode === "dark" ? "dark" : "light",
    subjectSide: record.subjectSide === "left" ? "left" : "right",
    focalX: numberIn(record.focalX, DEFAULT_IMAGE_SKIN_SETTINGS.focalX, 0, 1),
    focalY: numberIn(record.focalY, DEFAULT_IMAGE_SKIN_SETTINGS.focalY, 0, 1),
    reserveRatio: numberIn(record.reserveRatio, 0.34, 0.2, 0.45),
    blurPx: numberIn(record.blurPx, 26, 0, 40),
    workspaceOpacity: numberIn(record.workspaceOpacity, 0.62, 0.35, 0.9),
    cardOpacity: numberIn(record.cardOpacity, 0.74, 0.45, 0.96),
    sidebarOpacity: numberIn(record.sidebarOpacity, 0.82, 0.5, 0.98),
    readingVeilOpacity: numberIn(record.readingVeilOpacity, 0.24, 0, 0.65),
    saturation: numberIn(record.saturation, 0.86, 0.5, 1.2),
    palette,
  };
}
