/**
 * Inline `<svg>` icons and illustrations, rasterised on the page. The element is cloned with
 * every element's computed paint (`currentColor`, CSS fills and strokes, opacity) written inline,
 * sized to its layout box, serialised and decoded as an image at device resolution. References
 * to `<symbol>`s, gradients, clip paths and masks elsewhere in the document are copied in.
 *
 * Serialising costs more than a lookup, so each element keeps a signature of what can change its
 * pixels without a mutation inside it (root color, fill, stroke, size); while that and the
 * element's mutation version stay the same, the previous markup is reused.
 */
/** Note a mutation inside an svg, so its markup is serialised again. */
export declare function touchSvg(svg: Element): void;
/** Serialised markup of an inline svg at a layout size, with computed paint inlined. */
export declare function svgMarkup(svg: SVGSVGElement, style: CSSStyleDeclaration, width: number, height: number): string;
/** Decode markup into a bitmap of the given pixel size. */
export declare function rasteriseSvg(markup: string, width: number, height: number): Promise<ImageBitmap | null>;
