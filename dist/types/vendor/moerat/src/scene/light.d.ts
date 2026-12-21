/**
 * Where the light comes from for specular glass, shared by every scene of a window: the pointer,
 * or the device's tilt where the browser reports it without asking (not iOS, where the light
 * follows touch instead).
 */
export interface Light {
    pointer?: {
        x: number;
        y: number;
    };
    /** Tilt away from how the device was being held, degrees. */
    tilt?: {
        x: number;
        y: number;
    };
}
/** Follow the light while subscribed; `wake` runs whenever it moves. */
export declare function subscribeLight(view: Window, wake: () => void): {
    light: Light;
    release(): void;
};
/** The highlights' axis at rest: top left and bottom right, as on iOS. */
export declare const RESTING_ANGLE: number;
/**
 * The axis of the two highlights, radians on screen (y down), for glass centred at `x`, `y`:
 * towards the pointer, else turned by the device's tilt, else at rest. Both ends of the axis
 * are lit alike.
 */
export declare function lightAngle(light: Light, x: number, y: number): number;
/**
 * Turn `angle` towards `target` the short way (the axis repeats every half turn), easing over
 * about `time` seconds. Returns the new angle and whether it is still turning.
 */
export declare function approachAngle(angle: number, target: number, dt: number, time?: number): {
    angle: number;
    moving: boolean;
};
