import type { ComponentPropsWithRef, PointerEvent } from "react";
import type { TintAmount } from "../core/material.js";
import type { Appearance, MaterialKind } from "../protocol.js";
import type { RadiusSpec } from "../core/geometry.js";
export interface GlassButtonProps extends ComponentPropsWithRef<"button"> {
    /**
     * Highlights along the rim that follow the pointer, or the device's tilt where the browser
     * reports it. Default: the scene's.
     */
    specular?: boolean;
    material?: MaterialKind;
    /** Regular glass tint, from 0 (clear) to 1 (tinted). Inherits the scene setting. */
    tintAmount?: TintAmount;
    tint?: string | null;
    /** Default: the button's own border-radius. */
    radius?: RadiusSpec;
    labelsInGlass?: boolean;
    bleed?: number;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Adapt to what is behind this button. Default: the scene's. */
    adaptive?: boolean;
    /**
     * Scale at full press. By default, growth is proportional and capped at 16 px across the button.
     */
    pressScale?: number;
}
/** A real `<button>` that is glass: it grows, lights up under the pointer and springs back. */
export declare function GlassButton({ specular, material, tintAmount, tint, radius, labelsInGlass, bleed, appearance, adaptive, pressScale, ref, type, children, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, onKeyUp, onBlur, ...props }: GlassButtonProps): import("react").JSX.Element;
/**
 * A native action on an existing piece of glass. Deform its own face without
 * creating a canvas or changing which button receives the click on release.
 */
export declare function ActionButton({ onPointerDown, disabled, ...props }: ComponentPropsWithRef<"button">): import("react").JSX.Element;
/** Animate the entire element for native actions and custom pressable surfaces. */
export declare function useActionPress(disabled?: boolean, kind?: "action" | "surface" | "row"): (event: PointerEvent<HTMLElement>) => void;
