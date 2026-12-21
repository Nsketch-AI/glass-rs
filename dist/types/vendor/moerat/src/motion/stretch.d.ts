/**
 * Glass that a finger pulls past its edge. The pull is a rubber band towards the finger, carried
 * by springs so it eases in and snaps back; the glass grows towards the finger by the pull and
 * squeezes across it, as a drop of liquid would.
 */
import type { Rect } from "../protocol.js";
import type { Box } from "../core/geometry.js";
import type { Spring, SpringParams } from "../core/spring.js";
export interface Pull {
    readonly x: Spring;
    readonly y: Spring;
}
export declare const createPull: () => Pull;
/** Pull towards a point (rubber-banded outside `rect`, zero inside). */
export declare function pullToward(pull: Pull, point: {
    readonly x: number;
    readonly y: number;
}, rect: Rect, params: SpringParams, limit?: number, crossLimit?: number, resistance?: number): void;
export declare function pullRelease(pull: Pull, params: SpringParams): void;
export declare function stepPull(pull: Pull, dt: number): void;
export declare const pullMoving: (pull: Pull) => boolean;
/**
 * `rect` scaled by (sx, sy) about its centre, grown towards the pull by the pull's length and
 * squeezed across it: a pull of p along x makes it 1 / (1 + squeeze · |p| / width) as tall.
 */
export declare function stretchedBox(rect: Rect, pull: Pull, sx: number, sy: number, drift?: number, verticalDrift?: number): Box;
