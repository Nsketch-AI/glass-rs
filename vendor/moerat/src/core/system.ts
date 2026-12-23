import type { SystemGlass } from "../protocol";

/**
 * iOS regular glass, resolved from a surface's size, look and tint.
 *
 * Ported from UiUi's GlassMaterialProvider (https://github.com/ktiays/UiUi, MIT, (c) 2026 ktiays;
 * see NOTICE) and tuned against iOS 27: UiUi has no tint amount, and Apple holds highlights down
 * in proportion to their luma instead of dividing by it. The shader half is `systemBody` in
 * render/shaders/glass.frag.glsl.
 */
export const SYSTEM_FROST = 16;
/** Sigma of the detail a panel lets through, CSS px. Controls show it sharp. */
export const SYSTEM_SOFT_SIGMA = 5;

export const SYSTEM_FIELDS = [
  "panel", "darken", "lighten", "haze", "white", "black", "saturation", "fill", "shade", "bleed",
  "inset", "cover", "dark",
] as const satisfies readonly (keyof SystemGlass)[];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** `panel`: 0 at a control's size, 1 at a panel's. `amount`: the system tint, 0..1. */
export function systemGlass(dark: boolean, panel: number, amount: number): SystemGlass {
  // The system's tint slider rests at 0.5. Below it the glass clears; above it more blur and a
  // flat layer cover what is behind.
  const over = Math.max(0, amount * 2 - 1);
  const tinted = over * (1.35 - 0.35 * over);
  const clear = Math.max(0, 1 - amount * 2);
  const haze = clear > 0 ? 0.5 * (1 - clear) : lerp(0.5, 1, tinted);
  const bleed = 0.375 * panel;
  if (dark)
    return {
      panel,
      darken: lerp(0.9, 0.58, clear),
      lighten: 0,
      haze,
      white: 1.125,
      black: 0.125,
      saturation: 1.3 + 0.1 * Math.max(tinted, clear),
      fill: 0,
      shade: 1 - Math.max(0.35 + 0.1 * clear, 0.6 * (1 - panel)),
      bleed,
      inset: 0.06 * (1 - panel),
      cover: 0.46 * tinted,
      dark: 1,
    };
  return {
    panel,
    darken: 0,
    lighten: lerp(0.9, 0.68, clear),
    haze,
    white: 1.03,
    black: 0.4,
    saturation: 1.2,
    fill: 0.2 * (1 - clear),
    shade: 0.06,
    bleed,
    inset: 0.06,
    cover: 0.37 * tinted,
    dark: 0,
  };
}

/** Cross-fade two recipes: `t` 0 is `a`. */
export function mixSystem(a: SystemGlass, b: SystemGlass, t: number): SystemGlass {
  const mixed: { -readonly [K in keyof SystemGlass]: number } = { ...a };
  for (const field of SYSTEM_FIELDS) mixed[field] = lerp(a[field], b[field], t);
  return mixed;
}

/** Lay `veil` of a flat gray (`level`, 0..1) over the face, behind labels on busy backdrops. */
export function veilSystem(glass: SystemGlass, veil: number, level: number): SystemGlass {
  const keep = 1 - veil;
  const lay = (value: number) => value * keep + level * veil;
  return {
    ...glass,
    white: lay(glass.white),
    black: lay(glass.black),
    saturation: glass.saturation * keep,
  };
}
