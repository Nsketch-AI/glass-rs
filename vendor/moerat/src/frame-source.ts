/** A decoded, origin-clean video frame or a raster created by the stock capture path. */
export type FrameSource = ImageBitmap | VideoFrame;

export const widthOf = (image: FrameSource) =>
  "displayWidth" in image ? image.displayWidth : image.width;
export const heightOf = (image: FrameSource) =>
  "displayHeight" in image ? image.displayHeight : image.height;

let transferable: boolean | undefined;

/**
 * Keep the browser's decoded buffer alive through the worker transfer. WebCodecs enforces
 * origin cleanliness at construction. For sources needing alpha conversion, rotation or
 * significant downscaling, retain Moerat's premultiplied ImageBitmap path.
 */
export function decodedFrame(
  video: HTMLVideoElement,
  size: { width: number; height: number },
): VideoFrame | null {
  if (transferable === false || typeof VideoFrame === "undefined") return null;
  const { videoWidth: w, videoHeight: h } = video;
  // Avoid filling atlas pages with large videos displayed as tiny thumbnails.
  if (w > 2048 || h > 2048 || w * h > 4 * size.width * size.height) return null;
  let frame: VideoFrame;
  try {
    frame = new VideoFrame(video);
  } catch {
    return null;
  }
  if (
    frame.displayWidth !== w ||
    frame.displayHeight !== h ||
    ("rotation" in frame && frame.rotation) ||
    ("flip" in frame && frame.flip) ||
    frame.format?.includes("A")
  ) {
    frame.close();
    return null;
  }
  if (transferable === undefined) {
    // A constructor alone does not guarantee that the frame can cross a worker boundary.
    try {
      const moved = structuredClone(frame, { transfer: [frame] });
      transferable = true;
      return moved;
    } catch {
      transferable = false;
      frame.close();
      return null;
    }
  }
  return frame;
}
