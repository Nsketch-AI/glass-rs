/**
 * The value changes as soon as the pointer moves. The glass can rock slightly
 * around the end of the fill without bouncing the value or the track.
 */
import type { ThumbFrame } from "./thumb.js";
export { snapValue, valueAt, valueFraction } from "./range.js";
export type { SliderRange } from "./range.js";
export interface SliderFrame extends ThumbFrame {
    /** Visual position along the rail, in px, before pulling past an end. */
    readonly position: number;
    readonly pull: number;
    readonly lensOffset: number;
}
export interface SliderMachine {
    press(now: number, rtl?: boolean): void;
    release(now: number): void;
    /** Both the snapped position and the optional excess beyond an end are in px. */
    advance(dt: number, now: number, position: number, excess?: number): SliderFrame;
    readonly pressed: boolean;
}
export declare function createSliderMachine(options?: {
    reducedMotion?: () => boolean;
}): SliderMachine;
