/**
 * The tab bar's selection, as a pure state machine: events in, one frame of shapes out.
 *
 * The same lift drives the pill, magnification and rim, so a second press can interrupt
 * the handoff in either direction. A floating bar also swells and follows an outward pull.
 * All profiles grow by an inset based on height, independently of the width of the tab.
 *
 * The constants are in `constants.ts`. Segments can be of any width: the lens
 * position is its centre along the bar, and its rest size is interpolated between segments.
 */
import type { Rect, Rgba, Shape } from "../protocol.js";
import type { RadiusSpec } from "../core/geometry.js";
export interface LensLayout {
    /** The bar in its own px, usually (0, 0, width, height). */
    readonly bar: Rect;
    /** Each segment's resting pill in bar px, in order along the bar. */
    readonly segments: readonly Rect[];
    /** Segments a drag must not settle on. */
    readonly disabled?: readonly boolean[];
    /** Device pixels per CSS px. */
    readonly dpr: number;
}
export interface LensFrame {
    /** The bar, grown and stretched by the press. */
    readonly bar: Rect;
    readonly barLight: number;
    readonly pill: Rect;
    readonly pillAlpha: number;
    /** Brief attenuation of the selected label as the iOS picker lands. */
    readonly labelDim?: number;
    readonly lens: Rect;
    readonly lensAlpha: number;
    /** 0..1: how lifted the lens is (drives magnification and shadow). */
    readonly lift: number;
    /** The lens's centre magnification. */
    readonly magnify: number;
    /** The faint pill on the hovered segment, null while there is none to draw. */
    readonly hoverPill: Rect | null;
    readonly hoverAlpha: number;
    readonly selected: number;
    readonly moving: boolean;
}
export interface LensMachine {
    /** New measurements. Without a touch the lens stays on the selected segment. */
    layout(layout: LensLayout): void;
    /** A pointer hovers over segment `index`, or over none (null). */
    hover(index: number | null): void;
    /**
     * A finger or pointer went down on segment `index` at `point` (bar px); `now` is
     * performance.now() in ms.
     */
    press(index: number, point: {
        x: number;
        y: number;
    }, now?: number): void;
    /** The finger moved (bar px). */
    move(point: {
        x: number;
        y: number;
    }): void;
    /**
     * The finger lifted. With `commit` the lens settles on the nearest segment after a drag, or
     * on the pressed one after a tap; without, it returns to the selection. Returns the segment
     * now selected. `now` is performance.now() in ms.
     */
    release(commit: boolean, now?: number): number;
    /** The selection changed from outside (keyboard, a controlled value). */
    select(index: number, animate?: boolean): void;
    /** Advance by `dt` seconds; `now` is performance.now() in ms. */
    advance(dt: number, now: number): LensFrame;
    readonly selected: number;
    readonly touching: boolean;
    readonly dragging: boolean;
}
/**
 * "tabBar": a floating tab bar (the bar swells, the lens trails the finger on a soft spring and
 * squashes with speed). "segmented": a segmented control (`segmentedLens`).
 */
export type LensProfile = "tabBar" | "segmented" | "ios";
export declare function createLensMachine(initial: LensLayout, selected: number, options?: {
    reducedMotion?: () => boolean;
    profile?: LensProfile;
}): LensMachine;
/**
 * The shapes of one lens frame: the bar's body, the pill and the lens. A `segment` radius of
 * null makes the pill concentric with the bar: the bar's radius less the pill's inset from it.
 */
export declare function lensShapes(frame: LensFrame, radius: {
    bar: RadiusSpec;
    segment: RadiusSpec | null;
    restBar: Rect;
    selectionColor?: Rgba;
    pillTint?: Rgba;
    nativeTrack?: boolean;
    tabBar?: boolean;
}): Shape[];
/**
 * The room a lens needs around its bar: the height of the lens the surface's shadow ring is
 * sized for, and how far the lens can reach past the bar's edges at its largest.
 */
export declare function lensRoom(layout: LensLayout, profile: LensProfile): {
    lensHeight: number;
    overhang: number;
};
