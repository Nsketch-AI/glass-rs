/** A decoded, origin-clean video frame or a raster created by the stock capture path. */
export type FrameSource = ImageBitmap | VideoFrame;
export declare const widthOf: (image: FrameSource) => number;
export declare const heightOf: (image: FrameSource) => number;
/**
 * Keep the browser's decoded buffer alive through the worker transfer. WebCodecs enforces
 * origin cleanliness at construction. For sources needing alpha conversion, rotation or
 * significant downscaling, retain Moerat's premultiplied ImageBitmap path.
 */
export declare function decodedFrame(video: HTMLVideoElement, size: {
    width: number;
    height: number;
}): VideoFrame | null;
