/**
 * A glass button under a press: it grows, keeping its proportions, a light gathers in it, and a
 * finger dragged outside pulls it after itself through a rubber band. A quick tap still shows the
 * whole growth before it falls back.
 *
 * Growth is proportional up to a fixed pixel limit, independent of the drag.
 */
import type { Radii, Rect, Shape } from "../protocol.js";
export interface PressOptions {
    /** Scale at full press. Default: from the button's width, as above. */
    readonly scale?: number;
    /** Limit the pull on actions sharing a larger surface. */
    readonly pullLimit?: number;
    readonly reducedMotion?: () => boolean;
}
export interface PressFrame {
    readonly body: Rect;
    readonly scale: number;
    readonly light: number;
    readonly moving: boolean;
}
export interface PressMachine {
    /** The button's own size, in its px. */
    size(width: number, height: number): void;
    press(): void;
    /** Where the finger is now, in the button's px. */
    move(point: {
        x: number;
        y: number;
    }): void;
    release(): void;
    advance(dt: number): PressFrame;
    readonly pressed: boolean;
}
/** The full-press scale for a button `width` px wide. */
export declare function pressScale(width: number): number;
export declare function createPressMachine(options?: PressOptions): PressMachine;
/** The pressed body: the rest corners scaled with the growth, so the shape is kept. */
export declare const pressShapes: (frame: PressFrame, radii: Radii) => Shape[];
