import type { Shape } from "../protocol";
import { type Box, fromRect, union, EMPTY } from "./rect";

export const frostSigma = (frost: number) => frost >= 0.5 ? Math.round(frost * 2) / 2 : 0;

/**
 * Where a surface reads its backdrop, in its local CSS px: every shape with room for the
 * colour fringes and for a lens that shows a little more than it covers.
 */
export function readBounds(set: { readonly shapes: readonly Shape[] }): Box {
  let box: Box = EMPTY;
  for (const shape of set.shapes) {
    if (shape.alpha <= 0 || shape.role === "pill") continue;
    const r = shape.rect;
    const magnify = Math.max(shape.magnify, 0.05);
    const overshoot = magnify < 1 ? (1 / magnify - 1) * Math.max(r.width, r.height) * 0.5 : 0;
    // Conservative bounds for outward bend and dispersion on either shoulder.
    const bend =
      shape.role === "lens" ? (0.055 + 0.046) * Math.min(r.width, r.height) * shape.lift : 0;
    const margin = 4 + overshoot + bend;
    box = union(
      box,
      fromRect(r.x - margin, r.y - margin, r.width + 2 * margin, r.height + 2 * margin),
    );
  }
  return box;
}

/** Largest cell, CSS px; the downsample reads up to 8 × 8 bilinear taps per cell. */
export const MAX_CELL = 4;
/** Cells per sigma, at least: the Gaussian spans 2.5 cells per sigma at the largest cell. */
const CELLS_PER_SIGMA = 2.5;
/** Most taps to either side of the separable Gaussian (the shader's loop bound). */
export const MAX_TAPS = 16;

/**
 * The cell size, CSS px, for a frost of `sigma`. A frost too wide for the Gaussian's taps at the
 * largest cell takes larger cells, so the taps still span 2.5
 * sigma to either side.
 */
export function frostCell(sigma: number): number {
  const cell = Math.min(MAX_CELL, Math.max(1, sigma / CELLS_PER_SIGMA));
  return Math.max(cell, (2.5 * sigma) / MAX_TAPS);
}

export function frostTaps(sigma: number): number {
  return Math.min(MAX_TAPS, Math.ceil((2.5 * sigma) / frostCell(sigma)));
}

/**
 * Extra CSS px the backdrop must be painted past a glass read so every cell of the read can
 * blur inside `safeCells` without touching unpainted pixels, even at fractional positions.
 */
export function frostReach(sigma: number): number {
  if (sigma <= 0) return 0;
  const cell = frostCell(sigma);
  return (frostTaps(sigma) + 2) * cell + 2;
}
