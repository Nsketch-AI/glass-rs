import type { Appearance, Material, MaterialKind, Rgba } from "../protocol.js";
/**
 * The glass materials.
 *
 * How the worker reads these numbers (render/shaders/glass.frag.glsl):
 * - `frost` is the Gaussian sigma of the blurred backdrop, CSS px, averaged on 4 px cells in a
 *   gamma that favours the lighter (light glass, 1.4) or darker (dark glass, 0.8) detail.
 * - The rim bends what is behind it inward: a point `depth` px inside the edge looks
 *   `pull × radius × (1 − depth / bezel)^falloff` px further in, red and blue split by
 *   `dispersion` of that.
 * - The face's tone on luma: `seen + lift + luma × (gain − curve × luma) − luma`, then
 *   saturation around the new luma. The dark face keeps shadows deep and rolls off bright
 *   highlights. The light face leaves room for color even over a white page.
 * - Lighting: two thin specular rims from a light straight above (`shine`), a sheen just
 *   inside the lit edges, a faint shade inside the top and the flanks, and a hairline just
 *   outside the edge, darkest on the flanks.
 *
 * Clear glass is the same glass without frost and without tone: sharp, refracting, lit.
 */
export type GlassPreset = "ios-dark" | "ios-light" | "ios-auto" | "moerat";
export interface MaterialOptions {
    readonly preset?: GlassPreset;
    readonly kind: MaterialKind;
    readonly appearance: Appearance;
    /** Border box size, CSS px. */
    readonly width: number;
    readonly height: number;
    readonly tint: Rgba | null;
    /**
     * Glass that floats above the content (menus, popovers, dialogs) casts the deeper shadow
     * those cast.
     */
    readonly floating?: boolean;
    /** How tinted regular glass is (see `TintAmount`). Default: "default", 0.5. */
    readonly tintAmount?: TintAmount;
    readonly clearStyle?: "transparent" | "system";
    /**
     * 0..1: how far the shadow has moved from resting glass's towards floating glass's, as a
     * button's does while it opens into a menu panel.
     */
    readonly shadowLift?: number;
}
/**
 * How tinted regular glass is: from 0, "clear" (more of what is behind shows through, sharper), to 1, "tinted" (frostier, a
 * milkier face in light, a darker one in dark). "default" is 0.5. Only regular glass takes it: the clear material is a different glass, for
 * controls over media.
 */
export type TintAmount = number | "clear" | "default" | "tinted";
/** A `TintAmount` as a number in 0..1. */
export declare function tintAmountOf(amount: TintAmount | undefined): number;
/** Frost (Gaussian sigma, CSS px) of clear glass on floating panels, which carry text. */
export declare const CLEAR_PANEL_FROST = 3;
/** 0 at a control's size (64 px and under), 1 at a panel's (160 px and over). */
export declare function panelAmount(size: number): number;
export declare function resolveMaterial(options: MaterialOptions): Material;
/**
 * How far a surface's drawing reaches past its border box: its shadow, and the ring a lifted
 * lens casts. Use it (rounded up) as the surface's bleed so nothing is cut off.
 */
export declare function materialReach(material: Material, lensHeight?: number): number;
