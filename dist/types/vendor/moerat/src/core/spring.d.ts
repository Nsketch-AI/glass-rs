/**
 * Damped springs, described by a damping ratio (1 is critically
 * damped, below 1 bounces) and a response, the period in seconds of the undamped oscillation
 * (ω = 2π / response). Stepping uses the closed-form solution, so a long or uneven frame lands
 * exactly where the spring would be at that time instead of drifting or blowing up.
 *
 * A spring is plain data so state machines can hold many of them and copy them freely.
 * Retargeting keeps the current value and velocity, so any motion can be interrupted and
 * reversed mid-flight without a jump.
 */
export interface SpringParams {
    readonly dampingRatio: number;
    /** Seconds. */
    readonly response: number;
    /** Stop at the target instead of overshooting it. */
    readonly clamp?: boolean;
}
export interface Spring {
    value: number;
    velocity: number;
    target: number;
    params: SpringParams | null;
    /** False once the spring has come to rest on its target. */
    active: boolean;
}
/** Below both of these a spring is at rest. Absolute, in the spring's own units. */
export declare const springRest: {
    readonly displacement: 0.0001;
    readonly speed: 0.001;
};
export declare const createSpring: (value?: number) => Spring;
/** The same spring, stopping at its target instead of overshooting. */
export declare const clamped: (params: SpringParams) => SpringParams;
/**
 * Send a spring towards `target`. The current value and velocity carry over unless a velocity
 * is given, which is how a gesture hands its speed to the spring that takes over from it.
 */
export declare function springTo(spring: Spring, target: number, params: SpringParams, velocity?: number): void;
/** Put a spring at `value` and stop it. */
export declare function springSet(spring: Spring, value: number): void;
/** Offset from target and velocity after `t` seconds, for a spring starting at (x0, v0). */
export declare function solveSpring(params: SpringParams, x0: number, v0: number, t: number): {
    offset: number;
    velocity: number;
};
/** Advance a spring by `dt` seconds. Returns whether it is still moving. */
export declare function stepSpring(spring: Spring, dt: number): boolean;
/**
 * One semi-implicit Euler step of a spring towards `target`, for values that are pushed around
 * every frame (press light) rather than released towards a rest point.
 */
export declare function stepRate(value: number, rate: number, target: number, params: SpringParams, dt: number): {
    value: number;
    rate: number;
};
/**
 * A CSS cubic-bezier timing curve evaluated at progress `x` (0..1), solved by bisection. `steps`
 * bisections give 2^-steps precision in x.
 */
export declare function cubicBezier([x1, y1, x2, y2]: readonly [number, number, number, number], x: number, steps?: number): number;
