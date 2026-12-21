/**
 * The DOM walker: turns an element and its subtree into records and drafts.
 *
 * `walk(el, input, parent, deep)` (re)captures one element in place. With `deep`, every
 * descendant is captured again; without, the element's own drafts and direct text are captured
 * again and each child element that kept its inherited state is only checked for movement
 * (`reconcile`): unchanged children cost one rect read, moved ones are shifted rigidly, resized
 * ones are refreshed the same way, recursively. That is how a layout change spreads through
 * siblings and ancestors without restyling the page.
 */
import type { BitmapStore } from "./bitmaps.js";
import { type Frames } from "./frames.js";
import type { Ledger } from "./ledger.js";
import type { ElementRecord, Resource, TextRecord, Walk } from "./types.js";
export interface WalkHost {
    surfaceOf(element: Element): {
        id: number;
        labelsInGlass: boolean;
        body: boolean;
    } | null;
    /** The live frames of an element added with addSource (grabbed at `size` px), or null. */
    sourceOf(element: Element, size: {
        width: number;
        height: number;
    }): Resource | null;
    /** Something an element draws finished loading: capture it again. */
    loaded(element: Element): void;
    /** A shadow root was found: observe it too. */
    shadow(root: ShadowRoot): void;
    /** An element whose size should be watched (scrollers). */
    watch(element: Element): void;
    tainted(): void;
}
export declare function rootWalk(): Walk;
export declare class Walker {
    readonly root: Element;
    private readonly frames;
    private readonly store;
    private readonly ledger;
    private readonly host;
    readonly records: Map<Element, ElementRecord>;
    /** Surfaces whose labels the worker draws (their DOM text is transparent). */
    readonly labelHosts: Set<Element>;
    /** Form fields, to notice values set from script. */
    readonly forms: Set<ElementRecord>;
    private readonly keys;
    private readonly textCache;
    private readonly pendingText;
    private nextSheet;
    private nextKey;
    private readonly range;
    private lifted;
    private snapshots;
    dpr: number;
    private segmentDpr;
    /** Prefix of text-run cache keys; bumped when fonts load so stale runs are not reused. */
    epoch: number;
    constructor(root: Element, frames: Frames, store: BitmapStore, ledger: Ledger, host: WalkHost);
    /** Prepare for a pass that walks below `targets`: read scroll positions, lift label colors. */
    begin(targets: readonly Element[], fresh: boolean): void;
    /** Put back what `begin` and the walk lifted. Always called, in the same task. */
    end(): void;
    /**
     * Rasterise all text runs missed during this pass: a lone miss draws tightly on its own, while
     * multiple misses pack into shared sheets (one `transferToImageBitmap` and atlas upload per
     * sheet instead of one per line). Must run before `ledger.commit()`.
     */
    flushText(): void;
    private discardPending;
    private lift;
    private key;
    private cullOf;
    private visible;
    /** Capture an element in place (creating its record on first sight). */
    walk(el: Element, input: Walk, parent: ElementRecord | null, deep: boolean): ElementRecord;
    /** Check an element that should not have changed for movement; refresh it if it resized. */
    reconcile(record: ElementRecord): void;
    /** Move a whole subtree rigidly (a sibling above it grew). */
    translate(record: ElementRecord, dx: number, dy: number): void;
    private move;
    private retireDraft;
    private retireOwn;
    /** Forget a record that left the tree, with everything below it. */
    drop(node: ElementRecord | TextRecord): void;
    private adopt;
    private fill;
    private children;
    private box;
    private background;
    private bitmap;
    private text;
    /** A moving selection resamples its labels twice. Retain the fine strokes on 1x displays. */
    private labelDpr;
    /** A text run's draft, reusing a cached sheet/bitmap or queueing it for end-of-pass batching. */
    private run;
    /** The list marker of a list item: a bullet or a number, drawn as a text run. */
    private marker;
    /** Draw an element's replaced content. Returns true when its children are not rendered. */
    private content;
    private placeholder;
    private image;
    private svg;
    private media;
    private poster;
    /** The value (or placeholder) of an input, textarea or select, drawn in its content box. */
    private form;
    /**
     * A scroller moved far: capture what entered its window and let go of what is now far outside.
     * Records keep their normalised rects, so nothing already captured is read again.
     */
    recull(record: ElementRecord, scroller: number): void;
    /** Whether an element's text was captured only partly and the window now needs more of it. */
    private partial;
    /** Turn a captured element back into a culled one, freeing its items. */
    private release;
}
