/**
 * CSS colors as straight (not premultiplied) RGBA in 0..1.
 *
 * Computed styles almost always serialise colors as `rgb()`/`rgba()`, so those, hex and
 * `transparent` are parsed directly. Anything else (named colors, `hsl()`, `oklch()`,
 * `color(display-p3 ...)`, `color-mix()`) goes through a 1×1 canvas, which converts it to sRGB
 * exactly as the browser paints it. Results are cached by the exact string.
 */
import type { Rgba } from "../protocol.js";
export declare const TRANSPARENT: Rgba;
/** Parse any CSS color to straight sRGB RGBA in 0..1, or null if it is not a color. */
export declare function parseColor(css: string): Rgba | null;
/** Serialise for a canvas `fillStyle`. */
export declare function cssRgba(color: Rgba): string;
/** A CSS color as it applies on `element`: `var()`s resolved there, then parsed. */
export declare function resolveColor(value: string, element: Element, computed?: CSSStyleDeclaration): Rgba | null;
