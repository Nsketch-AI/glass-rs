/**
 * Small parsers for computed CSS values. Computed values are already resolved (lengths in px,
 * colors as rgb() or the authored color space), so these only split and convert.
 */
import type { BoxShadow, Radii, Rect } from "../protocol.js";
export declare const ZERO_RADII: Radii;
export declare const px: (value: string) => number;
/** Split on a separator that is not inside parentheses or quotes. */
export declare function splitTop(text: string, separator: "," | " " | "/"): string[];
/** A length or percentage against `basis`; `calc()` and other units resolve to null. */
export declare function lengthOf(token: string, basis: number): number | null;
/**
 * Per-corner radii of a box, scaled down together when adjacent corners overlap, as CSS does.
 * Elliptical corners become circular with the smaller radius. `width`/`height` are in the same
 * (layout) units as the computed values; the result is multiplied by `zoom`.
 */
export declare function radiiOf(style: CSSStyleDeclaration, width: number, height: number, zoom: number): Radii;
/** Radii of a box inset by `top/right/bottom/left` (padding box from border box, and so on). */
export declare function insetRadii(radii: Radii, top: number, right: number, bottom: number, left: number): Radii;
export declare function insetRect(rect: Rect, top: number, right: number, bottom: number, left: number): Rect;
/** Outer box shadows; `inset` shadows and invisible ones are dropped. */
export declare function shadowsOf(value: string, zoom: number): BoxShadow[];
/** Text shadows for the canvas: [x, y, blur, color], first painted on top. */
export declare function textShadowsOf(value: string): [number, number, number, string][];
/**
 * The scale an element applies to its own box and descendants: `transform`, the individual
 * `scale` property and `zoom`. Rotation and skew are ignored; the scale is the length of the
 * transformed x axis, which is right for rotations and close for mild skews.
 */
export declare function scaleOf(transform: string, scale: string, zoom: string): number;
export declare const rectEqual: (a: Rect, b: Rect, epsilon?: number) => boolean;
export declare const intersects: (a: Rect, b: Rect) => boolean;
export declare const contains: (outer: Rect, inner: Rect) => boolean;
export declare const expand: (r: Rect, dx: number, dy: number) => Rect;
export declare const shift: (r: Rect, dx: number, dy: number) => Rect;
