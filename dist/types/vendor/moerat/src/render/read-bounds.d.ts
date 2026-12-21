import type { Shape } from "../protocol.js";
import { type Box } from "./rect.js";
export declare const frostSigma: (frost: number) => number;
/**
 * Where a surface reads its backdrop, in its local CSS px: every shape with room for the
 * colour fringes and for a lens that shows a little more than it covers.
 */
export declare function readBounds(set: {
    readonly shapes: readonly Shape[];
}): Box;
/** Largest cell, CSS px; the downsample reads up to 8 × 8 bilinear taps per cell. */
export declare const MAX_CELL = 4;
/** Most taps to either side of the separable Gaussian (the shader's loop bound). */
export declare const MAX_TAPS = 16;
/**
 * The cell size, CSS px, for a frost of `sigma`. A frost too wide for the Gaussian's taps at the
 * largest cell takes larger cells, so the taps still span 2.5
 * sigma to either side.
 */
export declare function frostCell(sigma: number): number;
export declare function frostTaps(sigma: number): number;
/**
 * Extra CSS px the backdrop must be painted past a glass read so every cell of the read can
 * blur inside `safeCells` without touching unpainted pixels, even at fractional positions.
 */
export declare function frostReach(sigma: number): number;
