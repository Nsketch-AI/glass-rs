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
    /** A video that stopped or ran out of data has no later frame to wait for: its last is always taken. */
    private due;
    add(element: HTMLCanvasElement | HTMLVideoElement): () => void;
    private remove;
    dispose(): void;
}
