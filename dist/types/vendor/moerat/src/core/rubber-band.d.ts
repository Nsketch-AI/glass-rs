/**
 * A rubber band past a scroll's edges: a short pull follows almost one to
 * one, a long one approaches `limit` and never reaches it. `resistance` sets how quickly it
 * stiffens (0.55 is the scroll view's coefficient; glass bars use a stiffer 0.12).
 *
 *   rubberBand(d) = (1 − 1 / (d · resistance / limit + 1)) · limit
 */
import type { Rect } from "../protocol.js";
export declare function rubberBand(distance: number, limit: number, resistance?: number): number;
/** The distance that `rubberBand` turns into `offset`. Infinite at or beyond the limit. */
export declare function rubberBandInverse(offset: number, limit: number, resistance?: number): number;
/**
 * How far a point outside a rect pulls it, per axis, through the rubber band: zero inside, and
 * a resisted offset towards the point outside.
 */
export declare function rubberBandPull(point: {
    readonly x: number;
    readonly y: number;
}, rect: Rect, limit: number, resistance: number, verticalLimit?: number): {
    x: number;
    y: number;
};
