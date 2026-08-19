import type { ImageSkinSettings } from "../skin-settings.js";

const ROOT_ATTRIBUTE = "data-dsh-image-skin";
const VARIABLES = [
  "--dsh-skin-background-stack",
  "--dsh-skin-background-color",
  "--dsh-skin-background-position",
  "--dsh-skin-blur",
  "--dsh-skin-saturation",
] as const;

interface OriginalValue {
  priority: string;
  value: string;
}

export interface SkinRuntime {
  apply: (settings: ImageSkinSettings, imageUrl: string) => void;
  clear: () => void;
}

function rgba(hex: string, opacity: number): string {
  const channels = [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
  return `rgb(${channels[0]} ${channels[1]} ${channels[2]} / ${opacity})`;
}

function safeUrl(url: string): string {
  return url.replaceAll('"', "%22").replaceAll("\\", "%5C");
}

export function createSkinRuntime(documentRef: Document = document): SkinRuntime {
  const root = documentRef.documentElement;
  const originalAttribute = root.getAttribute(ROOT_ATTRIBUTE);
  const originals = new Map<string, OriginalValue>();
  for (const variable of VARIABLES) {
    originals.set(variable, {
      value: root.style.getPropertyValue(variable),
      priority: root.style.getPropertyPriority(variable),
    });
  }

  const apply = (settings: ImageSkinSettings, imageUrl: string) => {
    const { palette } = settings;
    const side = settings.subjectSide;
    const direction = side === "right" ? "to right" : "to left";
    const opaqueStop = Math.round((1 - settings.reserveRatio) * 100);
    const featherStop = Math.min(92, opaqueStop + 16);
    const veil = `linear-gradient(${direction}, ${rgba(palette.background, settings.readingVeilOpacity + 0.48)} 0%, ${rgba(palette.background, settings.readingVeilOpacity)} ${opaqueStop}%, transparent ${featherStop}%)`;
    const edge = `radial-gradient(circle at ${side === "right" ? "12% 4%" : "88% 4%"}, ${rgba(palette.border, 0.08)}, transparent 34%)`;
    root.setAttribute(ROOT_ATTRIBUTE, "active");
    root.style.setProperty(
      "--dsh-skin-background-stack",
      `${edge}, ${veil}, url("${safeUrl(imageUrl)}")`,
    );
    root.style.setProperty("--dsh-skin-background-color", palette.background);
    root.style.setProperty(
      "--dsh-skin-background-position",
      `${Math.round(settings.focalX * 100)}% ${Math.round(settings.focalY * 100)}%`,
    );
    root.style.setProperty("--dsh-skin-blur", `${settings.blurPx}px`);
    root.style.setProperty("--dsh-skin-saturation", String(settings.saturation));
  };

  const clear = () => {
    if (originalAttribute === null) root.removeAttribute(ROOT_ATTRIBUTE);
    else root.setAttribute(ROOT_ATTRIBUTE, originalAttribute);
    for (const variable of VARIABLES) {
      const original = originals.get(variable)!;
      if (original.value === "") root.style.removeProperty(variable);
      else root.style.setProperty(variable, original.value, original.priority);
    }
  };

  return { apply, clear };
}
