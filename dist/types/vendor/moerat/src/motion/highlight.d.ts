/**
 * A pill that follows the row under the pointer in a list or menu. It fades in where it is first
 * needed (it never slides in from a stale place), slides between rows on a quick, nearly
 * critically damped spring, and fades out in place. When the same row moves (the list scrolls),
 * the pill moves with it at once, keeping any slide in progress.
 */
import type { Radii, Rect, Rgba, Shape } from "../protocol.js";
import type { RadiusSpec } from "../core/geometry.js";
export interface HighlightFrame {
    readonly rect: Rect;
    readonly alpha: number;
    readonly moving: boolean;
}
export interface HighlightMachine {
    /**
     * The row to highlight, in the surface's px, or null for none. `key` names the row: the same
     * key at a new place is the row moving, not a new row.
     */
    target(rect: Rect | null, key?: unknown): void;
    advance(dt: number): HighlightFrame;
}
export declare function createHighlightMachine(options?: {
    reducedMotion?: () => boolean;
}): HighlightMachine;
/**
 * The pill of one highlight frame. With a `container` (the surface's size and corners), its
 * corners are concentric with the container's where it nears them (`concentricRadii`) and
 * `radius` elsewhere. They follow the pill as it slides, so it rounds into a corner as it gets
 * there.
 */
export declare const highlightShapes: (frame: HighlightFrame, radius: RadiusSpec, tint?: Rgba | null, container?: {
    readonly size: {
        width: number;
        height: number;
    };
    readonly radii: Radii;
} | null) => Shape[];
