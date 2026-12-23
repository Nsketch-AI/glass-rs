/**
 * Page capture: the DOM under the scene root, turned into display-list patches for the worker.
 *
 * What is captured
 * - Boxes: background color, border widths and one border color, per-corner radii (circular,
 *   scaled down together like CSS), outer box shadows, and opacity multiplied down the tree.
 *   Inline boxes that wrap get one box per line fragment.
 * - Background images: linear, radial and conic gradients (repeating too) and `url()` images,
 *   with size, position, repeat, origin and clip, rasterised into one bitmap per element.
 * - Text, one bitmap per line of each text node, drawn by the canvas text engine with the
 *   computed font, color (including -webkit-text-fill-color), letter and word spacing,
 *   text-transform, small caps, kerning, text shadows, underline / overline / line-through
 *   (propagated from ancestors), justified spacing and `text-overflow: ellipsis`. Because whole
 *   runs are drawn, bidi, complex scripts, ligatures and emoji come out as laid out.
 * - List markers (bullets and numbers) of list items.
 * - `<img>`/`<picture>` with object-fit and object-position, inline `<svg>` (paint resolved,
 *   referenced symbols and gradients copied in), `<video>`/`<canvas>` (live with addSource,
 *   otherwise one still per capture; a video's poster before it has frames).
 * - `<input>`, `<textarea>` (wrapped) and `<select>` values or placeholders in their content box.
 * - Clips for every overflow other than visible (padding box, inner radii), scrollers for
 *   overflow auto/scroll (and hidden ones that are scrolled), position fixed and the top layer.
 *
 * Paint order is DOM order with stacking contexts honoured: negative z-index, in-flow content,
 * then positioned and z-indexed content sorted by z-index (see order.ts for the approximation).
 *
 * Limitations
 * - Rotation, skew and perspective are ignored: boxes are their axis-aligned bounding boxes and
 *   only the scale of a transform is applied to borders, radii and text.
 * - Not drawn: outlines and focus rings, inset shadows, border styles other than solid (dashed,
 *   dotted and double draw solid), per-side border colors (the first visible side's color is
 *   used), elliptical corners (the smaller radius is used), filters, backdrop filters, blend
 *   modes, masks and clip-path, background-clip: text (such text is invisible), scrollbars,
 *   iframes, native form control chrome (checkboxes, radios, ranges, select arrows), the
 *   caret and the selection highlight, ::before/::after content, ::backdrop, vertical writing
 *   modes, and text-stroke.
 * - Fonts: font-feature-settings, font-variation-settings and font-variant-numeric have no
 *   canvas equivalent; text using them may differ slightly in width.
 * - Pixels the page cannot read are not sent: cross-origin images, videos and canvases without
 *   CORS draw a neutral placeholder (counted as page.capture.tainted). An `<img>` loaded
 *   without `crossorigin` is loaded again with it, and drawn if its server allows CORS. SVG
 *   images cannot load external resources, and `<use>` of an external sprite file draws nothing.
 * - Only the window around what is visible is captured: each scroller's visible area plus one
 *   of its own size beyond every edge. Scrolling further captures more (immediately when the
 *   edge gets close). An element entirely outside its window is skipped with its subtree, even
 *   if a descendant overflows it into view (a fixed or absolute descendant of an off-screen
 *   element is missed until that element is captured).
 * - In-flow content paints element by element instead of "all backgrounds, then all text".
 * - Sticky elements are re-read when their scroller scrolls, one frame behind at worst.
 * - Changes are noticed through DOM mutations, resizes, font and image loads, CSS transitions and
 *   animations, hover, focus and form input. Changes that produce none of those (styles from
 *   `:has()` or sibling selectors reacting to another element, the Web Animations API,
 *   stylesheet rules inserted with insertRule) need `invalidate()`.
 * - Only the light DOM under `root` and open shadow roots are walked: portals rendered outside
 *   `root` are not captured.
 */
import type { DisplayListPatch, Rect, Rgba, SurfacePlace } from "../protocol.js";
import type { Telemetry } from "../scene/telemetry.js";
export interface CaptureHost {
    /**
     * The glass surface an element is, or null. `rank` is its place in paint order among surfaces
     * as of this frame (higher paints later), where the host knows it.
     */
    surfaceOf(element: Element): {
        id: number;
        labelsInGlass: boolean;
        body: boolean;
        rank?: number;
    } | null;
    /**
     * Every glass surface's element, walked or not: one inside a subtree that was hidden when it
     * was captured (a header fading in from opacity 0) still has content moving under it.
     */
    surfaces(): Iterable<Element>;
    /**
     * A surface's border box on screen as the host measured it with nothing written since (a
     * zero-size rect when the surface is hidden), or null to read it from the DOM.
     */
    surfaceRect?(element: Element): Rect | null;
    /** Where a surface is on screen now, by id; null while it isn't shown. */
    surfacePlace?(id: number): SurfacePlace | null;
    /** Complete optical footprint, including the moving lens and blur kernel. */
    sampleRect?(element: Element): Rect | null;
    /**
     * Running non-CSS animations from the host's shared `document.getAnimations()` scan, or null to
     * scan `root` directly (for shadow-root or standalone captures).
     */
    scriptedAnimations?(): readonly Animation[] | null;
    /** A scroller moved (including inside an open shadow root where window capture doesn't reach). */
    onScrolled?(): void;
    /** A patch to post to the worker, with its ImageBitmaps in `transfer`. */
    send(patch: DisplayListPatch, transfer: Transferable[]): void;
    /** Something changed under glass: the scene should draw a frame. */
    requestFrame(): void;
    /** A live source has a new picture: draw it, though nothing moves. Else `requestFrame`. */
    refresh?(): void;
    /**
     * Whether the scene is animating. Idle-time capture of what no glass shows waits until it
     * isn't (at most `IDLE_DEFER_MS`), so it doesn't take frame time from the motion.
     */
    busy?(): boolean;
    readonly telemetry: Telemetry;
}
export interface Capture {
    /** Flat [scrollerId, dx, dy, ...] since capture, read synchronously for this frame. */
    scrollDeltas(): Float32Array;
    /** Whether `scrollDeltas()` would now differ from `previous` (which it returned earlier). */
    scrolledFrom(previous: Float32Array): boolean;
    /** Recapture an element's subtree (or everything) before the next frame. */
    invalidate(element?: Element): void;
    /** Send pending patches now (the scene calls it before posting a frame). */
    flush(): void;
    /** Feed a canvas or video element's frames live. Returns a stop function. */
    addSource(element: HTMLCanvasElement | HTMLVideoElement): () => void;
    /** The scroller `element` is, by id, once the capture has seen it; else null. */
    scrollerOf(element: Element): number | null;
    /**
     * Whether everything under glass has been captured and sent: the root has been walked, nothing
     * is waiting to be captured before the next frame and no image or icon is still decoding.
     */
    settled(): boolean;
    destroy(): void;
}
export declare function createCapture(root: HTMLElement, host: CaptureHost, options: {
    backdrop: Rgba;
}): Capture;
