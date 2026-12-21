/**
 * CSS background images (gradients and `url()` images) rasterised on the page into one bitmap
 * per element, at the element's border-box size and device resolution.
 *
 * Every layer honours background-size, -position, -repeat, -origin and -clip (except `text`).
 * Gradients are linear, radial and conic, repeating or not, with stops interpolated the way CSS
 * does it (premultiplied, in sRGB or in Oklab when the gradient asks for it). The canvas cannot
 * interpolate like that, so each segment is subdivided into short canvas stops.
 */
export interface Background {
    readonly key: string;
    draw(): ImageBitmap | null;
}
/**
 * Plan an element's background images. Returns null when nothing can be drawn yet (images still
 * loading: `onLoad` is called with the element when they arrive).
 */
export declare function backgroundOf(element: Element, style: CSSStyleDeclaration, value: string, width: number, height: number, borders: readonly [number, number, number, number], zoom: number, dpr: number, onLoad: (element: Element) => void): Background | null;
/** Paint a CSS gradient over (0, 0, width, height) of the context's current space. */
export declare function paintGradient(context: OffscreenCanvasRenderingContext2D, text: string, width: number, height: number): void;
