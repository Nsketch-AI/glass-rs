/** Switch lift and shared geometry for glass thumbs. */
import type { Rect, Shape } from "../protocol.js";
export interface ThumbFrame {
    /** 0..1: how far the thumb has lifted into its lens. */
    readonly progress: number;
    /** Stretch along the path, as a fraction of the lifted length. */
    readonly stretch: number;
    /** Visual shift from the fill along the screen axis, in px. */
    readonly lensOffset?: number;
    readonly moving: boolean;
}
export interface ThumbMachine {
    press(now: number): void;
    release(now: number): void;
    /** `position` is where the thumb is along its path (px), for its speed. */
    advance(dt: number, now: number, position: number): ThumbFrame;
    readonly pressed: boolean;
}
export declare function createThumbMachine(options?: {
    reducedMotion?: () => boolean;
}): ThumbMachine;
/** Which control a thumb belongs to: their lenses grow differently. */
export type ThumbKind = "switch" | "slider";
/** The lens around a thumb of `size`, in the thumb's px. */
export declare function thumbLensRect(size: {
    width: number;
    height: number;
}, frame: ThumbFrame, vertical?: boolean, kind?: ThumbKind): Rect;
/** The thumb's lens as a shape, or nothing while the thumb rests. */
export declare function thumbShapes(size: {
    width: number;
    height: number;
}, frame: ThumbFrame, vertical?: boolean, kind?: ThumbKind): Shape[];
