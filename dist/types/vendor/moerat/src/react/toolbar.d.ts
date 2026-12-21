import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol.js";
import type { RadiusSpec } from "../core/geometry.js";
export interface GlassToolbarProps extends ComponentPropsWithRef<"div"> {
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: the scene's.
     */
    specular?: boolean;
    material?: MaterialKind;
    tint?: string | null;
    /** Default: "capsule". */
    radius?: RadiusSpec;
    /** The toolbar floats over content (a window's toolbar over a scrolling page). */
    floating?: boolean;
    appearance?: Appearance;
    /** Default: "horizontal". */
    orientation?: "horizontal" | "vertical";
}
/**
 * A row of tools on one piece of glass. A glass pill rests under the tool the pointer is over
 * or pressing, sliding from tool to tool, and concentric with the bar near its ends. Arrow
 * keys, Home and End move focus between the tools.
 */
export declare function GlassToolbar({ specular, material, tint, radius, floating, appearance, orientation, ref, children, onKeyDown, onPointerOver, onPointerLeave, onFocus, onBlur, ...props }: GlassToolbarProps): import("react").JSX.Element;
export interface GlassToolbarButtonProps extends ComponentPropsWithRef<"button"> {
}
/** One tool: a real button, usually holding an icon (give it an `aria-label`). */
export declare function GlassToolbarButton({ type, ...props }: GlassToolbarButtonProps): import("react").JSX.Element;
/** A thin rule between groups of tools. */
export declare function GlassToolbarSeparator(props: ComponentPropsWithRef<"span">): import("react").JSX.Element;
export interface GlassToolbarSpacerProps extends Omit<ComponentPropsWithRef<"span">, "children"> {
    /**
     * "flexible" fills the room the bar has (give the bar a width); "fixed" keeps a standard gap.
     * Either way the tools on each side become separate pieces of glass. Default: "flexible".
     */
    sizing?: "fixed" | "flexible";
}
/** Splits the toolbar into separate pieces of glass, with space between them. */
export declare function GlassToolbarSpacer({ sizing, ...props }: GlassToolbarSpacerProps): import("react").JSX.Element;
