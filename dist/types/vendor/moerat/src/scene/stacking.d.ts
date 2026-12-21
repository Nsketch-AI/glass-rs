/**
 * Ranks glass surfaces in the order the browser paints them, so each surface sees exactly the
 * surfaces painted below it.
 *
 * Two surfaces are compared inside their nearest common stacking context: whichever of the
 * contexts that contain them (directly under the common one) has the higher z-index paints
 * later, and on a tie the later one in the document does. Every surface is a stacking context
 * itself (`isolation: isolate`), and a stacking context without a z-index paints at level 0, so
 * this matches CSS painting order for everything a surface can be inside. A surface nested in
 * another paints above it.
 */
export declare function rankSurfaces(surfaces: readonly HTMLElement[]): Map<HTMLElement, number>;
/**
 * Whether an inline `style` changed from `before` to `after` in transform values alone
 * (`transform`, `translate`, `rotate`, `scale`), with every changed one set before and after,
 * so the element was and still is a stacking context and nothing else about it changed: its
 * painting order, its box, its overflow and its own paint are as they were. Script moving glass
 * (a wrapper's transform written every frame) changes nothing else.
 */
export declare function transformOnlyChange(before: string | null, after: string | null): boolean;
