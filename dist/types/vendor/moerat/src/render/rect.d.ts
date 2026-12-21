/** Axis-aligned boxes as [left, top, right, bottom], the form region bookkeeping needs. */
export type Box = readonly [left: number, top: number, right: number, bottom: number];
export declare const EMPTY: Box;
export declare function isEmpty(b: Box): boolean;
export declare function union(a: Box, b: Box): Box;
export declare function intersect(a: Box, b: Box): Box;
export declare function intersects(a: Box, b: Box): boolean;
/** Whether `inner` lies entirely inside `outer`. An empty `inner` always does. */
export declare function contains(outer: Box, inner: Box): boolean;
export declare function expand(b: Box, by: number): Box;
export declare function fromRect(x: number, y: number, width: number, height: number): Box;
/** The device-pixel box covering a CSS box at `scale`, rounded outwards. */
export declare function toPixels(b: Box, scale: number, width: number, height: number): Box;
/**
 * Boxes that together cover what a layer needs, or holds. Far apart, they stay separate, so glass
 * at the top and at the bottom of a page doesn't make everything between them part of the region.
 */
export type Region = readonly Box[];
/** `region` with `box` added, joined with the boxes it overlaps or nearly touches. */
export declare function withBox(region: Region, box: Box): Box[];
/** The box of `region` that holds all of `box`, or the one sharing most with it. */
export declare function holding(region: Region, box: Box): Box;
/** Whether one box of `region` holds all of `box`. */
export declare function covers(region: Region, box: Box): boolean;
/**
 * `region` with the boxes just painted, recorded exactly: a box a new one holds is dropped, and
 * boxes join only into exact rectangles, so the region never claims a pixel nobody painted (an
 * L of two paints never becomes their bounding box). Past MAX_PAINTED boxes only the new paint
 * is kept, so lookups stay short.
 */
export declare function withPainted(region: Region, painted: readonly Box[]): Box[];
/**
 * `region` with `box` added, joined only with boxes it extends into one exact rectangle, so the
 * region never claims a cell or pixel outside the boxes it was given.
 */
export declare function joinExact(region: readonly Box[], box: Box): Box[];
