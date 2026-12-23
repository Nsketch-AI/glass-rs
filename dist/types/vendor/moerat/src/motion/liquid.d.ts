/**
 * A button that melts into a menu, after UiUi's LiquidMorphAnimation (MIT, see NOTICE).
 *
 * Two drops share one spring. The menu's drop starts inside the button and grows into the
 * panel; the button's own drop shrinks to a quarter of its size and is swallowed by it. Until
 * then a neck joins the two. The outline is plain SVG path data, so the browser can clip its
 * own backdrop blur to it: no page capture, no worker frame between the glass and its labels.
 */
import type { Rect } from "../protocol.js";
import { type Spring } from "../core/spring.js";
export interface Liquid {
    /** 0 at the button, 1 at the menu. Position, size and the labels' fade all follow it. */
    readonly open: Spring;
    /** 0 for the panel's own corners, 1 for a drop. */
    readonly round: Spring;
    /** How far the menu's drop is pushed off its path, px at full size. */
    readonly kick: Spring;
    /** 1 while the labels are magnified and out of focus. */
    readonly lens: Spring;
    /** How strongly the two drops pull together, 0..1. */
    readonly union: Spring;
    opening: boolean;
    /** Seconds since the last change of direction. */
    time: number;
}
export interface LiquidGeometry {
    readonly panel: {
        readonly width: number;
        readonly height: number;
    };
    /** The button, relative to the panel's top left corner. */
    readonly button: Rect;
    /** The panel's corner radius. */
    readonly radius: number;
}
export declare const createLiquid: () => Liquid;
export declare function aimLiquid(state: Liquid, opening: boolean, geometry: LiquidGeometry, instant?: boolean): void;
/** Advance by `dt` seconds. Returns whether anything still moves. */
export declare function stepLiquid(state: Liquid, dt: number): boolean;
export interface LiquidShape {
    readonly rect: Rect;
    readonly radius: number;
}
/**
 * Everything to draw at one moment. `path` and `rim` are for an element that reaches `bleed` px
 * past the panel on every side; the rest is relative to the panel.
 */
export declare function liquidFrame(state: Liquid, { panel, button, radius }: LiquidGeometry, bleed?: number): {
    menu: LiquidShape;
    source: LiquidShape;
    path: string;
    rim: string;
    /** For the panel-sized element holding the rows, scaled about its top center. */
    labels: {
        x: number;
        y: number;
        scale: number;
        alpha: number;
        blur: number;
        clip: string;
    };
    face: {
        alpha: number;
        scale: number;
        x: number;
        y: number;
    };
};
/** A rounded rectangle with continuous corners, which tighten to arcs as it becomes a capsule. */
export declare function outline({ rect, radius }: LiquidShape): string;
/** The film between two drops: a band tangent to both, pinched in the middle. */
export declare function neck(menu: LiquidShape, source: LiquidShape, reach: number): string;
