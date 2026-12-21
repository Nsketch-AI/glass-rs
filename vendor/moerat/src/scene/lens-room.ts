import type { Material, Shape } from "../protocol";

// 80 CSS px for the floating shadow plus 32 px of drag room. This is a starting
// allocation only. The renderer still draws every pixel at the original DPR.
export const initialLensRoom = 112;

/**
 * WebKit commits the whole placeholder, even its transparent edges. Reserve less
 * than the maximum pull if the full draw bounds fit. Keep the larger allocation
 * after a long pull so the canvas never shrinks during the spring's release.
 */
export function lensCanvasRoom(
  original: number,
  previous: number | undefined,
  size: { width: number; height: number },
  shapes: readonly Pick<Shape, "rect">[],
  shadow: Material["shadow"],
): number {
  // Match localDrawBounds in render/renderer.ts. A ring extends at most 46 × 1.5
  // CSS px. Apply the larger radius to every shape, with 3 px for antialiasing.
  const radius = Math.max(
    46 * 1.5,
    shadow
      ? 1.5 * shadow.blur +
          Math.max(Math.abs(shadow.x), Math.abs(shadow.y)) +
          Math.max(0, shadow.spread)
      : 0,
  );
  let outer = 0;
  for (const { rect } of shapes) {
    outer = Math.max(
      outer,
      -rect.x,
      -rect.y,
      rect.x + rect.width - size.width,
      rect.y + rect.height - size.height,
    );
  }
  const room = previous ?? initialLensRoom;
  return outer + radius + 3 > room ? original : room;
}
