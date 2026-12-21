/**
 * Slider value math. Its own module with no imports, so the React entry can place a slider's
 * thumb and fill on first render without loading the motion machines.
 */
export interface SliderRange {
    readonly min: number;
    readonly max: number;
    /** 0 or less for continuous. */
    readonly step: number;
}
/** A value kept in range and on a step (steps count from `min`). */
export declare function snapValue(value: number, { min, max, step }: SliderRange): number;
/** 0..1 along the track for a value. */
export declare const valueFraction: (value: number, { min, max }: SliderRange) => number;
/** The value at `along` px of a track `length` px long (from its start edge). */
export declare const valueAt: (along: number, length: number, range: SliderRange) => number;
