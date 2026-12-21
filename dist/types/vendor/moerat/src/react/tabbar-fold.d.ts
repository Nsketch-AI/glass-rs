import { type RefObject } from "react";
import type { Rect, Shape } from "../protocol.js";
/**
 * Reshapes a bar's glass for this frame. `slots` are the resting pills of the bar's tabs, in the
 * px of `bar`, as the shapes are.
 */
export type BarFold = (shapes: Shape[], bar: Rect, slots: readonly Rect[], now: number, dt: number) => {
    shapes: Shape[];
    moving: boolean;
};
/** The compact bar's box along the expanded one, px. */
interface CompactBox {
    readonly x: number;
    readonly width: number;
}
/** The bar's shapes at `progress` from expanded (0) to compact (1). */
export declare function foldShapes(shapes: readonly Shape[], bar: Rect, slots: readonly Rect[], anchor: number, compact: CompactBox, progress: number): Shape[];
/**
 * Folds a tab bar to its active tab and back on touch screens. The bar keeps its expanded box
 * throughout, so the canvas never changes size mid-motion: the glass inside it is reshaped, and
 * the tabs are moved to match the frame that is on screen rather than the one being prepared.
 */
export declare function useTabBarFold(host: RefObject<HTMLElement | null>, folded: boolean, activeValue: string | undefined, compactWidth: number): {
    folding: boolean;
    fold: RefObject<BarFold | null>;
};
export {};
