import type { DeformParams } from "./constants.js";
export interface Deform {
    stretch: number;
    rate: number;
    pace: number;
}
export declare const createDeform: () => Deform;
/**
 * Like the slider, stretch with the travel spring's velocity and kick back on
 * braking. The source is continuous through tap, drag, snap and reversal.
 */
export declare function stepDeform(state: Deform, speed: number, params: DeformParams, dt: number): void;
export declare const deformMoving: (state: Deform) => boolean;
