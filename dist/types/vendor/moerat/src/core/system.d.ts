import type { SystemGlass } from "../protocol.js";
/**
 * iOS regular glass, resolved from a surface's size, look and tint.
 *
 * Ported from UiUi's GlassMaterialProvider (https://github.com/ktiays/UiUi, MIT, (c) 2026 ktiays;
 * see NOTICE) and tuned against iOS 27: UiUi has no tint amount, and Apple holds highlights down
 * in proportion to their luma instead of dividing by it. The shader half is `systemBody` in
 * render/shaders/glass.frag.glsl.
 */
export declare const SYSTEM_FROST = 16;
/** Sigma of the detail a panel lets through, CSS px. Controls show it sharp. */
export declare const SYSTEM_SOFT_SIGMA = 5;
export declare const SYSTEM_FIELDS: readonly ["panel", "darken", "lighten", "haze", "white", "black", "saturation", "fill", "shade", "bleed", "inset", "cover", "dark"];
/** `panel`: 0 at a control's size, 1 at a panel's. `amount`: the system tint, 0..1. */
export declare function systemGlass(dark: boolean, panel: number, amount: number): SystemGlass;
/** Cross-fade two recipes: `t` 0 is `a`. */
export declare function mixSystem(a: SystemGlass, b: SystemGlass, t: number): SystemGlass;
/** Lay `veil` of a flat gray (`level`, 0..1) over the face, behind labels on busy backdrops. */
export declare function veilSystem(glass: SystemGlass, veil: number, level: number): SystemGlass;
