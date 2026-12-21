import type { BitmapItem } from "../protocol";
import { type Box, type Region, expand, fromRect, intersect, isEmpty, joinExact, toPixels } from "./rect";

/**
 * Map screen reads to texels in a live frame. The display list already resolved
 * object-fit and object-position into rect and source. Round out to device pixels
 * before unprojecting, then include the neighbouring texels for linear filtering.
 */
export function sampledTexels(
  { rect, source }: Pick<BitmapItem, "rect" | "source">,
  dx: number, dy: number, reads: Region, scale: number,
  width: number, height: number,
): Box[] {
  const x = rect.x + dx;
  const y = rect.y + dy;
  const dest = fromRect(x, y, rect.width, rect.height);
  if (isEmpty(dest)) return [];
  const kx = source.width / rect.width;
  const ky = source.height / rect.height;
  let boxes: Box[] = [];
  for (const read of reads) {
    const overlap = intersect(expand(read, 1 / scale), dest);
    if (isEmpty(overlap)) continue;
    const src: Box = [
      source.x + (overlap[0] - x) * kx,
      source.y + (overlap[1] - y) * ky,
      source.x + (overlap[2] - x) * kx,
      source.y + (overlap[3] - y) * ky,
    ];
    const crop = toPixels(expand(src, 1), 1, width, height);
    if (!isEmpty(crop)) boxes = joinExact(boxes, crop);
  }
  return boxes;
}
