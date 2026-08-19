import type { SkinMode, SkinPalette } from "../skin-settings.js";

interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface ImageAnalysis {
  mode: SkinMode;
  palette: SkinPalette;
}

function clampChannel(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function hex({ r, g, b }: Rgb): string {
  return `#${[r, g, b]
    .map((value) => clampChannel(value).toString(16).padStart(2, "0"))
    .join("")}`.toUpperCase();
}

function mix(first: Rgb, second: Rgb, weight: number): Rgb {
  return {
    r: first.r * weight + second.r * (1 - weight),
    g: first.g * weight + second.g * (1 - weight),
    b: first.b * weight + second.b * (1 - weight),
  };
}

function luminance({ r, g, b }: Rgb): number {
  const linear = [r, g, b].map((value) => {
    const channel = value / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return linear[0]! * 0.2126 + linear[1]! * 0.7152 + linear[2]! * 0.0722;
}

function saturation(color: Rgb): number {
  const channels = [color.r, color.g, color.b].map((value) => value / 255);
  const high = Math.max(...channels);
  const low = Math.min(...channels);
  if (high === low) return 0;
  const lightness = (high + low) / 2;
  return (high - low) / (1 - Math.abs(2 * lightness - 1));
}

function contrast(first: Rgb, second: Rgb): number {
  const [high, low] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (high! + 0.05) / (low! + 0.05);
}

function ensureContrast(foreground: Rgb, background: Rgb, target = 4.5): Rgb {
  if (contrast(foreground, background) >= target) return foreground;
  const toward = luminance(background) > 0.42
    ? { r: 18, g: 18, b: 18 }
    : { r: 244, g: 244, b: 244 };
  let result = foreground;
  for (let step = 1; step <= 10; step += 1) {
    result = mix(toward, foreground, step / 10);
    if (contrast(result, background) >= target) return result;
  }
  return toward;
}

export function analyzePixels(data: Uint8ClampedArray): ImageAnalysis {
  const colors: Rgb[] = [];
  let total = { r: 0, g: 0, b: 0 };

  for (let index = 0; index < data.length; index += 16) {
    if ((data[index + 3] ?? 0) < 180) continue;
    const color = {
      r: data[index] ?? 0,
      g: data[index + 1] ?? 0,
      b: data[index + 2] ?? 0,
    };
    colors.push(color);
    total = {
      r: total.r + color.r,
      g: total.g + color.g,
      b: total.b + color.b,
    };
  }

  if (colors.length === 0) {
    throw new Error("The image contains no visible pixels.");
  }

  const average = {
    r: total.r / colors.length,
    g: total.g / colors.length,
    b: total.b / colors.length,
  };
  const sorted = [...colors].sort((a, b) => luminance(a) - luminance(b));
  const darkest = sorted[Math.floor(sorted.length * 0.12)] ?? average;
  const accent = [...colors]
    .filter((color) => luminance(color) > 0.06 && luminance(color) < 0.88)
    .sort((a, b) => saturation(b) - saturation(a))[0] ?? average;
  const mode: SkinMode = luminance(average) > 0.5 ? "light" : "dark";
  const lightNeutral = mix(average, { r: 250, g: 248, b: 244 }, 0.18);
  const darkNeutral = mix(darkest, { r: 18, g: 20, b: 24 }, 0.42);
  const background = mode === "light" ? lightNeutral : darkNeutral;
  const textSeed = mode === "light"
    ? mix(darkest, { r: 28, g: 27, b: 25 }, 0.35)
    : mix(lightNeutral, { r: 244, g: 244, b: 242 }, 0.35);
  const textPrimary = ensureContrast(textSeed, background);
  const textSecondary = ensureContrast(mix(textPrimary, background, 0.68), background, 3);
  const sidebar = mode === "light"
    ? mix(darkest, { r: 28, g: 29, b: 31 }, 0.52)
    : mix(darkest, { r: 9, g: 12, b: 16 }, 0.55);
  const card = mode === "light"
    ? mix(lightNeutral, { r: 255, g: 255, b: 255 }, 0.72)
    : mix(background, { r: 255, g: 255, b: 255 }, 0.88);

  return {
    mode,
    palette: {
      accent: hex(mix(accent, mode === "light" ? darkest : lightNeutral, 0.78)),
      background: hex(background),
      border: mode === "light" ? "#FFFFFF" : hex(mix(lightNeutral, background, 0.3)),
      card: hex(card),
      sidebar: hex(sidebar),
      textPrimary: hex(textPrimary),
      textSecondary: hex(textSecondary),
      workspace: hex(mix(background, card, 0.78)),
    },
  };
}

async function loadImage(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === "function") {
    return createImageBitmap(file, { imageOrientation: "from-image" });
  }

  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Unable to decode the image."));
      image.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function analyzeImage(file: Blob): Promise<ImageAnalysis> {
  const image = await loadImage(file);
  const scale = Math.min(1, 96 / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context === null) throw new Error("Canvas is unavailable.");
  context.drawImage(image, 0, 0, width, height);
  if ("close" in image && typeof image.close === "function") image.close();
  return analyzePixels(context.getImageData(0, 0, width, height).data);
}
