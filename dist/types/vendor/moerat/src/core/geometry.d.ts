/**
 * Rect and radius arithmetic shared by the scene and the motion machines. Rects are top-left
 * based (`protocol.Rect`); motion often works around centres, so `Box` is the same rect
 * described by its centre.
 */
import type { Radii, Rect } from "../protocol.js";
/** A rect described by its centre. */
export interface Box {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
}
export declare const clamp: (value: number, min: number, max: number) => number;
export declare const mix: (from: number, to: number, amount: number) => number;
export declare const rect: (x: number, y: number, width: number, height: number) => Rect;
export declare const toBox: (r: Rect) => Box;
export declare const fromBox: (b: Box) => Rect;
/** Grow (or with negative values shrink) a rect on each side. */
export declare const outset: (r: Rect, dx: number, dy?: number) => Rect;
export declare const translate: (r: Rect, dx: number, dy: number) => Rect;
/** Scale a rect about a point (its own centre by default). */
export declare function scaleRect(r: Rect, sx: number, sy?: number, about?: {
    x: number;
    y: number;
}): Rect;
export declare const mixRect: (a: Rect, b: Rect, amount: number) => Rect;
export declare function intersect(a: Rect, b: Rect): Rect | null;
export declare function union(a: Rect, b: Rect): Rect;
/** A rect of DOMRect-like values, copied so it can be posted. */
export declare const fromDomRect: (r: {
    x: number;
    y: number;
    width: number;
    height: number;
}) => Rect;
export declare const uniformRadii: (radius: number) => Radii;
/** Fully rounded ends along the shorter side. */
export declare const capsuleRadii: (r: {
    readonly width: number;
    readonly height: number;
}) => Radii;
/**
 * Shrink radii that don't fit, the way CSS does: when two corners on one side ask for more
 * than the side's length, every corner is scaled by the same factor.
 */
export declare function fitRadii(radii: Radii, size: {
    readonly width: number;
    readonly height: number;
}): Radii;
export declare const scaleRadii: (radii: Radii, factor: number) => Radii;
/** How a shape's corners are given: fully round ends, one radius, or each corner. */
export type RadiusSpec = "capsule" | number | Radii;
export declare function resolveRadii(spec: RadiusSpec, size: {
    readonly width: number;
    readonly height: number;
}): Radii;
/**
 * Corners for a shape nested in a container, concentric with the container's corners. Each
 * corner of `inner` (a rect in the container's px) takes the container's radius at that corner
 * less how far it sits from it (the larger of its distances to the corner's two edges), so the
 * two curves run parallel. Away from the container's corners that is less than `own`, which it
 * keeps: a row in the middle of a menu has its own radius, the first row's top corners follow
 * the menu's. A side never holds more curve than its length: the corner beside a following one gives way.
 */
export declare function concentricRadii(inner: Rect, container: {
    readonly width: number;
    readonly height: number;
}, containerRadii: Radii, own: Radii): Radii;
