/**
 * Live sources: canvas and video elements whose frames are fed to the worker as they change.
 *
 * Each source owns one bitmap id. A new frame is uploaded under the same id, which the worker
 * writes in place when the size is unchanged (no item update, no repack); a size change
 * recaptures the element so its item's source rect follows. Videos are sampled with
 * `requestVideoFrameCallback` (or every animation frame while playing where that is missing);
 * canvases every animation frame while they are on screen. A frame is only grabbed when the
 * previous one has landed and the element is actually captured.
 */
import type { BitmapStore } from "./bitmaps.js";
import type { Resource } from "./types.js";
export declare class Sources {
    private readonly store;
    /** A new frame is queued: the scene should draw. */
    private readonly onFrame;
    /** The element's capture must be redone (added, removed, resized). */
    private readonly invalidate;
    private readonly bindings;
    private next;
    constructor(store: BitmapStore,
    /** A new frame is queued: the scene should draw. */
    onFrame: () => void,
    /** The element's capture must be redone (added, removed, resized). */
    invalidate: (element: Element) => void);
    /** The live resource of an element, telling the source what size to grab at. */
    resourceOf(element: Element, size: {
        width: number;
        height: number;
    } | null): Resource | null;
    sample(underGlass: (element: Element) => boolean): void;
    add(element: HTMLCanvasElement | HTMLVideoElement): () => void;
    private remove;
    dispose(): void;
}
