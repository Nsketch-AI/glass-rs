import type { ComponentPropsWithRef, RefObject } from "react";
import type { Appearance, MaterialKind } from "../protocol.js";
import type { RadiusSpec } from "../core/geometry.js";
import type { BarFold } from "./tabbar-fold.js";
export interface GlassSegmentedProps extends Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "role"> {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    /** Tabs (`tablist`/`tab`) or a choice (`radiogroup`/`radio`). Default: "tabs". */
    kind?: "tabs" | "radio";
    /** Keep long category lists inside a fixed glass track. Swipe to reveal more. */
    scrollable?: boolean;
    disabled?: boolean;
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: the scene's.
     */
    specular?: boolean;
    material?: MaterialKind;
    tint?: string | null;
    /**
     * Floating regular iOS controls use the system picker rail by default.
     * Choose "glass" for a single layer matching a glass button or "toolbar"
     * for the 48 pt floating toolbar with a translucent recessed selection.
     */
    track?: "picker" | "glass" | "toolbar";
    /**
     * "neutral" uses the system label color for the chosen track.
     * "blue" uses a blue accent and a darkened selection, as on a tab bar.
     * "dark" uses that darkened selection with the neutral label color.
     * Omit for the control's default (neutral iOS picker, blue tabs and Moerat).
     */
    selectionStyle?: "neutral" | "blue" | "dark";
    /** The bar's corners. Default: "capsule". */
    radius?: RadiusSpec;
    /** The pill's corners. Default: the bar's less the pill's inset, concentric with the bar. */
    segmentRadius?: RadiusSpec;
    /**
     * Draw labels in the glass instead of using native text and icons, so the lifted lens
     * magnifies and bends them at its rim. Defaults off for scrolling iOS strips.
     */
    labelsInGlass?: boolean;
    bleed?: number;
    /**
     * The bar casts a floating shadow and uses the tab bar's lens motion. Default: false.
     */
    floating?: boolean;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** With `kind="radio"`, submit the value in forms under this name. */
    name?: string;
}
/**
 * A segmented control or tab bar. The selected segment sits on a glass pill; pressing lifts it
 * into a magnifying lens that can be dragged between segments, stretching the bar at its ends,
 * and settles on the nearest segment. Keyboard: arrows, Home and End move and select.
 */
export declare function GlassSegmented({ value: valueProp, defaultValue, onValueChange, kind, scrollable, disabled, specular, material, tint, radius, segmentRadius, labelsInGlass: drawLabels, bleed, floating, track, selectionStyle, appearance, name, ref, children, onPointerDown, onPointerMove, onPointerLeave, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, fold, suspendLens, ...props }: GlassSegmentedProps & {
    /** @internal The tab bar's minimize motion, which reshapes the glass while it is set. */
    fold?: RefObject<BarFold | null>;
    /** @internal A compact or moving tab bar accepts clicks without starting a lens drag. */
    suspendLens?: boolean;
}): import("react").JSX.Element;
export interface GlassSegmentedItemProps extends Omit<ComponentPropsWithRef<"button">, "value" | "role"> {
    value: string;
}
/** One segment: a real button, a `tab` or a `radio` by the control's kind. */
export declare function GlassSegmentedItem({ value, disabled, onClick, children, ...props }: GlassSegmentedItemProps): import("react").JSX.Element;
