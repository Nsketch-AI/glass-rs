import type { ComponentPropsWithRef } from "react";
import type { TintAmount } from "../core/material.js";
import type { Appearance, MaterialKind } from "../protocol.js";
export interface GlassGroupProps extends ComponentPropsWithRef<"div"> {
    material?: MaterialKind;
    /** Regular glass tint, from 0 (clear) to 1 (tinted). Inherits the scene setting. */
    tintAmount?: TintAmount;
    tint?: string | null;
    appearance?: Appearance;
    /** The glass floats above content (a tab bar over a scrolling page). */
    floating?: boolean;
    /**
     * How far apart pieces start to melt together, px: at this gap they begin to bridge, and they
     * are fully joined by the time they touch. Default: 7.33.
     */
    spacing?: number;
    /** Draw all members' labels in the glass instead of using native text and icons. Default: false. */
    labelsInGlass?: boolean;
    /** The group's shadow will lift to a floating one (a menu): keep room for it from the start. */
    liftable?: boolean;
    /** Adapt to what is behind this group. Default: the scene's. */
    adaptive?: boolean;
}
/** Fraction of the merge radius remaining as the satellite pieces fold in. */
export declare const morphScale: WeakMap<HTMLElement, number>;
/**
 * A group of glass that melts together. Put glass components inside it (a `GlassTabBar` and a
 * round `GlassButton` beside it, a row of buttons): they are drawn as one piece of glass whose
 * parts bridge when they come within `spacing` of each other, as when a pressed button grows
 * towards its neighbour. Lay the members out with CSS; the group is a plain `div`.
 */
export declare function GlassGroup({ material, tintAmount, tint, appearance, floating, spacing, labelsInGlass, liftable, adaptive, ref, children, ...props }: GlassGroupProps): import("react").JSX.Element;
