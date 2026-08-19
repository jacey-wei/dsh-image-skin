import type { ThemeTokenOverrides } from "@deepseek-ai/dsh-client-ui-theme/client";

import type { ImageSkinSettings } from "../skin-settings.js";

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16)) as [
    number,
    number,
    number,
  ];
}

function alpha(hex: string, opacity: number): string {
  const [r, g, b] = channels(hex);
  return `rgb(${r} ${g} ${b} / ${opacity})`;
}

function mix(first: string, amount: number, second: string): string {
  return `color-mix(in oklch, ${first} ${amount}%, ${second})`;
}

export function buildSkinTokenOverrides(
  settings: ImageSkinSettings,
): ThemeTokenOverrides {
  const colors = settings.palette;
  const same = (value: string) => ({ light: value, dark: value });
  const workspace = alpha(colors.workspace, settings.workspaceOpacity);
  const card = alpha(colors.card, settings.cardOpacity);
  const sidebar = alpha(colors.sidebar, settings.sidebarOpacity);

  return {
    "--dsw-alias-bg-base": same(workspace),
    "--dsw-alias-bg-layer-1": same(card),
    "--dsw-alias-bg-layer-2": same(alpha(colors.card, Math.min(0.98, settings.cardOpacity + 0.08))),
    "--dsw-alias-bg-layer-3": same(alpha(colors.card, Math.min(0.99, settings.cardOpacity + 0.13))),
    "--dsw-alias-bg-module-platform": same(card),
    "--dsw-alias-bg-overlay": same(alpha(colors.card, 0.96)),
    "--dsw-alias-border-l1": same(alpha(colors.border, 0.1)),
    "--dsw-alias-border-l2": same(alpha(colors.border, 0.16)),
    "--dsw-alias-border-l3": same(alpha(colors.border, 0.23)),
    "--dsw-alias-border-l4": same(alpha(colors.border, 0.32)),
    "--dsw-alias-brand-primary": same(colors.accent),
    "--dsw-alias-button-info-fill": same(colors.accent),
    "--dsw-alias-button-info-hover": same(mix(colors.accent, 82, colors.textPrimary)),
    "--dsw-alias-label-primary": same(colors.textPrimary),
    "--dsw-alias-label-secondary": same(colors.textSecondary),
    "--dsw-alias-label-tertiary": same(mix(colors.textSecondary, 74, colors.background)),
    "--dsw-alias-label-caption": same(mix(colors.textSecondary, 62, colors.background)),
    "--dsw-alias-label-dimmed": same(mix(colors.textSecondary, 46, colors.background)),
    "--dsw-alias-markdown-inline-code": same(alpha(colors.card, 0.88)),
    "--dsw-alias-state-business-primary": same(colors.accent),
    "--dsw-alias-state-business-tertiary": same(alpha(colors.accent, 0.14)),
    "--dsw-alias-interactive-bg-hover": same(alpha(colors.textPrimary, 0.07)),
    "--dsw-alias-interactive-bg-hover-solid": same(alpha(colors.card, 0.9)),
    "--dsw-alias-interactive-bg-hover-accent": same(alpha(colors.accent, 0.15)),
    "--dsw-alias-interactive-bg-active": same(alpha(colors.textPrimary, 0.11)),
    "--dsw-specific-sidebar-fill": same(sidebar),
    "--dsw-specific-sidebar-nav-item-active-accent": same(alpha(colors.accent, 0.2)),
    "--dsw-specific-sidebar-nav-item-active": same(alpha(colors.textPrimary, 0.12)),
    "--dsw-specific-sidebar-nav-item-hover": same(alpha(colors.textPrimary, 0.08)),
    "--dsw-specific-bubble": same(alpha(colors.card, 0.74)),
    "--dsw-specific-bubble-highlight": same(alpha(colors.accent, 0.2)),
    "--dsw-static-deepseek-500": same(colors.accent),
    "--dsw-static-deepseek-200": same(alpha(colors.accent, 0.38)),
  };
}
