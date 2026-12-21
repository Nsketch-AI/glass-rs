import type { SpringParams } from "../vendor/moerat/src/core/spring.js";
import type { DeformParams } from "../vendor/moerat/src/motion/constants.js";
import type { Deform } from "../vendor/moerat/src/motion/deform.js";
/** Rust and the JS fallback implement the same Moerat equations. */
export declare function preloadGlass(): Promise<boolean>;
export declare function solve(params: SpringParams, x: number, v: number, t: number): {
    offset: number;
    velocity: number;
} | undefined;
export declare function stretch(state: Deform, speed: number, params: DeformParams, dt: number): {
    value: number;
    rate: number;
    pace: number;
} | undefined;
