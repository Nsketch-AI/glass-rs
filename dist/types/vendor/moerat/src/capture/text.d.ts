/**
 * Text: where each line of a text node sits (from `Range.getClientRects()`), which characters are
 * on it, and the line drawn into its own bitmap with the canvas text engine.
 *
 * Whole line runs are drawn rather than glyphs, so shaping, ligatures, kerning, bidi reordering
 * and color emoji come from the same engine that laid the page out. A text node's lines are
 * found from its client rects; the character offset where each needed line starts is found with
 * a galloping binary search over the node's non-space characters, one single-character range per
 * probe. Only lines inside the capture window are split and drawn.
 */
import type { Rect } from "../protocol.js";
import type { Decoration, RunMeta } from "./types.js";
export interface TextStyle {
    /** Canvas font shorthand at CSS size. */
    readonly font: string;
    readonly size: number;
    readonly color: string;
    readonly direction: CanvasDirection;
    readonly letterSpacing: number;
    readonly wordSpacing: number;
    readonly justify: boolean;
    readonly align: string;
    readonly whiteSpace: string;
    readonly transform: string;
    readonly stretch: string;
    readonly caps: string;
    readonly kerning: string;
    readonly shadows: readonly [number, number, number, string][];
    readonly decorations: readonly Decoration[];
    readonly tabSize: number;
    /** Everything above in one string, for cache keys. */
    readonly key: string;
}
/** The text style of an element's own text, or null when its text paints nothing. */
export declare function textStyleOf(style: CSSStyleDeclaration, decorations: readonly Decoration[]): TextStyle | null;
export interface FontMetrics {
    readonly ascent: number;
    readonly descent: number;
    readonly xHeight: number;
}
export declare function metricsOf(style: TextStyle): FontMetrics;
/** Width of a string in CSS px at the style's size, letter spacing included. */
export declare function measure(text: string, style: TextStyle): number;
/** Forget measurements after fonts load. */
export declare function resetMetrics(): void;
/** A line box of a text node, in viewport coordinates now. */
export interface Line {
    left: number;
    right: number;
    top: number;
    bottom: number;
}
/** Group a text node's client rects into lines (several rects per line for bidi runs). */
export declare function linesOf(rects: DOMRectList): Line[];
/**
 * Offsets of the code points in `data` that aren't white space, as `/\S/gu` would match them
 * (a surrogate pair counts once, at its first unit), without a match object for each.
 */
export declare function nonSpaceStops(data: string): number[];
/**
 * Character offsets where lines start, for the lines in `needed` (and the line after each, so
 * every needed line has an end). Index i of the result is the start of line i, or -1 if it was
 * not computed. Index lines.length is the text's end.
 */
export declare function lineStarts(range: Range, node: Text, lines: readonly Line[], needed: readonly number[], whiteSpace: string): number[];
/** Whether the whitespace at `offset` takes up room on its line (it was not collapsed away). */
export declare function spaceRendered(range: Range, node: Text, offset: number): boolean;
/** The characters of one line as drawn: whitespace processed and text-transform applied. */
export declare function lineText(raw: string, style: TextStyle, keepLeadingSpace: boolean, lastLine: boolean): string;
/** Cut text to fit `width` CSS px with a trailing ellipsis. */
export declare function truncate(text: string, style: TextStyle, width: number): string;
export declare const hasVisibleText: (data: string) => boolean;
export interface Run {
    readonly text: string;
    readonly style: TextStyle;
    /** The line box on screen: CSS px, after transforms. */
    readonly box: Rect;
    /** The scale transforms apply to the text (1 for none). */
    readonly zoom: number;
    readonly dpr: number;
    /** Stretch spaces so the run fills the box (justified text). */
    readonly fill: boolean;
    /** Snap glyph rasterisation to quarter-pixel x phase (needed for sharp in-glass labels). */
    readonly subpixel?: boolean;
}
/** Bitmap pixels per layout px: the device ratio times the transform scale, in steps. */
export declare function rasterScale(zoom: number, dpr: number): number;
export declare function runKey(run: Run): string;
export interface RunLayout {
    readonly scale: number;
    readonly width: number;
    readonly height: number;
    readonly left: number;
    readonly phase: number;
    readonly baseline: number;
    readonly ascent: number;
    readonly pixelWidth: number;
    readonly pixelHeight: number;
    readonly meta: RunMeta;
}
/** Compute bitmap dimensions and baseline metrics for a text run without touching a canvas. */
export declare function layoutRun(run: Run): RunLayout | null;
/** Draw one run into a bitmap. */
export declare function drawRun(run: Run, precomputed?: RunLayout): {
    image: ImageBitmap;
    meta: RunMeta;
} | null;
export interface SheetRun {
    readonly run: Run;
    readonly layout: RunLayout;
    readonly x: number;
    readonly y: number;
}
/**
 * Draw many text runs into one shared bitmap sheet, sorting by font style so canvas state is set
 * once per style and only a single `transferToImageBitmap` and atlas upload crosses to the worker.
 */
export declare function drawTextSheet(entries: readonly SheetRun[], width: number, height: number): ImageBitmap | null;
/** Where a run's bitmap goes on screen, from its line box and the bitmap's metadata. */
export declare function runRect(box: Rect, zoom: number, dpr: number, meta: RunMeta, image: {
    width: number;
    height: number;
}): Rect;
/** Apply `text-transform` to text that is not split into lines (form values). */
export declare function transformText(text: string, transform: string): string;
