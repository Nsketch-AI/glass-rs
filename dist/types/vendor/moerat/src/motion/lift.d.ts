/**
 * Two small machines every pressed shape uses.
 *
 * - A lift rises to 1 while pressed and falls back after. A quick tap must still show the whole
 *   lift, so a release during the rise can wait for the peak before falling.
 * - A press light gathers in the glass under a finger and fades out after the release. A short
 *   tap lingers at full brightness for about one rise time, so it is visible at all.
 */
import type { Spring } from "../core/spring.js";
import type { LiftSprings } from "./constants.js";
export type LiftPhase = "resting" | "rising" | "peaked" | "waiting" | "falling";
export interface Lift {
    phase: LiftPhase;
    readonly value: Spring;
}
export declare const createLift: () => Lift;
export declare function liftPress(lift: Lift, springs: LiftSprings): void;
export declare function liftRelease(lift: Lift, springs: LiftSprings): void;
export declare function stepLift(lift: Lift, dt: number, springs: LiftSprings): void;
export declare const liftMoving: (lift: Lift) => boolean;
type LightState = {
    readonly phase: "idle";
} | {
    readonly phase: "rising";
} | {
    readonly phase: "full";
} | {
    readonly phase: "finishing";
} | {
    readonly phase: "lingering";
    readonly wait: number;
    readonly waitRate: number;
} | {
    readonly phase: "falling";
};
export interface PressLight {
    state: LightState;
    value: number;
    rate: number;
}
export declare const createPressLight: () => PressLight;
export declare const lightPressed: (light: PressLight) => boolean;
export declare function lightPress(light: PressLight): void;
export declare function lightRelease(light: PressLight): void;
export declare function lightMoving(light: PressLight): boolean;
/** The light is an explicit integrator, so it is stepped in fixed slices to read the same at any rate. */
export declare function stepLight(light: PressLight, dt: number): void;
export {};
