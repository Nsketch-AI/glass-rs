// Page zoom changes devicePixelRatio. Pinch zoom changes only the visual viewport.
// Round up in device-pixel steps so a continuous pinch needn't reallocate every frame.
export function segmentDensity(device: number, pinch: number): number {
  if (!Number.isFinite(pinch) || pinch <= 1.01) return device;
  return Math.max(device, Math.min(9, Math.ceil(device * pinch - 0.01)));
}

// Limit the extra backing store, including transparent margins. Reduce the
// density uniformly instead of clipping one end of an unusually wide control.
export function fitSegmentDensity(
  desired: number,
  device: number,
  width: number,
  height: number,
): number {
  const sideLimit = 8192 / Math.max(1, width, height);
  const areaLimit = Math.sqrt(4_194_304 / Math.max(1, width * height));
  return Math.min(desired, sideLimit, Math.max(device, Math.floor(areaLimit)));
}
