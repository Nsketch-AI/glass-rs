/**
 * Images, videos and canvases: whether the page may read their pixels, how `object-fit` and
 * `object-position` place them, and turning them into bitmaps at the size they are shown.
 *
 * A cross-origin image without CORS taints any canvas it touches, and the worker cannot upload a
 * tainted bitmap, so those are never sent. Same-origin, `data:` and `blob:` sources are readable,
 * except an SVG, which the browser marks unreadable when it holds a `foreignObject` (HTML drawn as
 * an image), whatever its origin; it and anything else are probed once by drawing one pixel and
 * reading it back.
 */
import type { Rect } from "../protocol.js";
/**
 * Whether a loaded image's pixels can be read (and so sent to the worker). The answer depends on
 * how it was fetched as well as where from: the same URL is unreadable without CORS and readable
 * with it.
 */
export declare function imageReadable(image: HTMLImageElement, src: string): boolean;
/** Whether a video's frames can be read: same origin, CORS, or a media stream. */
export declare function videoReadable(video: HTMLVideoElement): boolean;
/**
 * Whether a canvas can be read. It's never asked for a context to find out: asking a canvas that
 * has none yet claims it, for 2D, and a WebGPU or WebGL renderer starting on it a moment later is
 * left without one. Its snapshot is checked instead (`bitmapOf`), and one that couldn't be read
 * is remembered here.
 */
export declare function canvasReadable(canvas: HTMLCanvasElement): boolean;
export interface Placement {
    /** Where the visible part goes, CSS px. */
    readonly dest: Rect;
    /** The visible part of the source, in natural pixels. */
    readonly source: Rect;
    /** The whole object's size on screen, CSS px (for choosing a bitmap size). */
    readonly object: {
        readonly width: number;
        readonly height: number;
    };
}
/**
 * Place a source of `natural` size in `content` the way `object-fit` and `object-position` do.
 * Natural sizes are image pixels, which CSS treats as CSS px at 1x (then scaled by `zoom`).
 */
export declare function fitObject(fit: string, position: string, content: Rect, natural: {
    width: number;
    height: number;
}, zoom: number): Placement | null;
/**
 * Bitmap size for a source shown at `object` CSS px: the natural size, scaled down when it is
 * much larger than the device pixels it covers (no point uploading a 4000 px photo for an avatar).
 */
export declare function bitmapSize(natural: {
    width: number;
    height: number;
}, object: {
    width: number;
    height: number;
}, dpr: number, vector: boolean): {
    width: number;
    height: number;
};
/** The size an image is drawn from: natural size, or the shown size for SVGs without one. */
export declare function naturalSize(image: HTMLImageElement, content: Rect): {
    width: number;
    height: number;
    vector: boolean;
};
/** Decode an element into a premultiplied bitmap of the given size. */
export declare function bitmapOf(source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement, width: number, height: number): Promise<ImageBitmap | null>;
/**
 * A decoded image for a URL, loaded with CORS when cross-origin so it can be read. Null while
 * loading (the element is invalidated when it arrives) or when it cannot be read.
 */
export declare function loadImage(url: string, element: Element, onLoad: (element: Element) => void): HTMLImageElement | null;
