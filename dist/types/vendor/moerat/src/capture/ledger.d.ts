/**
 * What the worker has been told, and what it should be told next. Walks adopt new drafts and
 * retire old ones; a commit diffs them by key against the items already sent, so a recapture that
 * finds nothing changed sends nothing. Bitmap references are counted per draft and released
 * after the commit, so a bitmap moving from an old draft to its replacement is never freed.
 */
import type { Item } from "../protocol.js";
import type { BitmapStore } from "./bitmaps.js";
import type { Draft, ElementRecord, Resource } from "./types.js";
export declare class Ledger {
    private readonly store;
    /** The current draft for every key. */
    readonly live: Map<number, Draft>;
    private readonly sent;
    private touched;
    private retired;
    private released;
    private structural;
    private upserts;
    private removes;
    constructor(store: BitmapStore);
    adopt(draft: Draft): void;
    retire(draft: Draft): void;
    /** Paint order may have changed (children, keys, or stacking attributes changed). */
    markStructural(): void;
    /** A draft changed in place (moved with its element). */
    touch(draft: Draft): void;
    get pending(): boolean;
    /** Apply everything adopted, retired and touched since the last commit. */
    commit(root: ElementRecord | null): void;
    /** A bitmap became ready (or changed size): send the drafts that were waiting for it. */
    ready(resource: Resource): void;
    private emit;
    take(): {
        upsert: Item[];
        remove: number[];
    };
    /** Forget everything sent (the next patch is a reset). */
    clearSent(): void;
}
