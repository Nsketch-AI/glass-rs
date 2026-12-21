import type { RadiusSpec } from "../core/geometry.js";
export interface GlassHighlightProps {
    /** The element to highlight (a menu row, a list item), inside the surface; null for none. */
    target: HTMLElement | null;
    /**
     * The pill's corners away from the surface's corners. Default: the target's own border-radius,
     * or a capsule if it has none.
     */
    radius?: RadiusSpec;
    /**
     * Near the surface's corners, follow them: each corner of the pill takes the surface's radius
     * less the pill's distance from it, so the first row of a menu is concentric with the menu.
     * Default: true.
     */
    concentric?: boolean;
    /** CSS color laid over the pill. */
    tint?: string | null;
}
/**
 * A glass pill inside the enclosing surface that follows `target`: it fades in on the first
 * target, slides between targets, follows a target as it scrolls and fades out on null. Renders
 * nothing itself; put it anywhere inside a `GlassSurface`.
 */
export declare function GlassHighlight({ target, radius, concentric, tint, }: GlassHighlightProps): null;
