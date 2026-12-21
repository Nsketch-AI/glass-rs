import { type FrameSource } from "../frame-source.js";
/**
 * Every bitmap the capture sends: text runs, icons, images, gradients and live frames. Bitmaps
 * are shared by a content key and reference-counted by the items drawing them. When the last
 * item lets go, a bitmap is kept a little longer within a pixel budget, so one that comes back
 * after a re-render or a scroll is neither drawn nor uploaded again. Bitmaps that took a decode
 * to make (an image, an icon) are the last to go: the ones drawn synchronously (text runs,
 * gradients) leave first, so images keep the whole budget they had before those were kept.
 *
 * Uploads and releases queue up here and leave with the next patch. A bitmap released before it
 * was ever sent is closed locally and never mentioned to the worker.
 */
import type { BitmapUpload } from "../protocol.js";
import type { Resource } from "./types.js";
export declare class BitmapStore {
    private readonly onReady;
    private readonly byKey;
    /** Unused, ready resources that took a decode to make, in least-recently-used order. */
    private readonly idle;
    /** Unused, ready resources drawn synchronously, in least-recently-used order. */
    private readonly idleDrawn;
    /** Resources drawn synchronously (see `putSync`). */
    private readonly drawn;
    private idlePixels;
    private nextId;
    private readonly live;
    private uploads;
    private releases;
    /** Bitmap ids the worker has received. */
    private readonly sent;
    private disposed;
    /** Bitmaps being produced (an image decoding, an icon rasterising). */
    private producing;
    constructor(onReady: (resource: Resource) => void);
    get(key: string): Resource | undefined;
    /** Take a resource out of the idle lists, if it is in one. */
    private wake;
    private create;
    /** A resource whose bitmap is ready now. */
    putSync(key: string, image: ImageBitmap): Resource;
    /** A resource produced later; items drawing it wait until it is ready. */
    putAsync(key: string, produce: () => Promise<ImageBitmap | null>): Resource;
    /** Whether any bitmap is still being produced, so what's captured isn't all drawn yet. */
    get busy(): boolean;
    /** A resource owned by its creator (a live source): never shared, never freed by refs. */
    owned(key: string): Resource;
    /** Replace an owned resource's bitmap (a new video frame). */
    replace(resource: Resource, image: FrameSource): void;
    private ready;
    private fail;
    acquire(resource: Resource): void;
    release(resource: Resource): void;
    /** Release unused bitmaps down to a budget, the synchronously drawn ones first. */
    trim(pixels: number, count: number): void;
    /** Free an owned resource's bitmap. */
    drop(resource: Resource): void;
    private free;
    hasPending(): boolean;
    /** Everything queued for the next patch. */
    take(): {
        bitmaps: BitmapUpload[];
        transfer: FrameSource[];
        releases: number[];
    };
    dispose(): void;
}
