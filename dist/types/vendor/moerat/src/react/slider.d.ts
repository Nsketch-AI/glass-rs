import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol.js";
export interface GlassSliderProps extends Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "role" | "children"> {
    value?: number;
    defaultValue?: number;
    /** Every change, while dragging too. */
    onValueChange?: (value: number) => void;
    /** Once a drag or key press is done. */
    onValueCommit?: (value: number) => void;
    /** Default: 0. */
    min?: number;
    /** Default: 100. */
    max?: number;
    /** Default: 1. 0 for continuous. */
    step?: number;
    /** Show a dot at every step (with a `step` above 0 and at most 40 of them). Default: false. */
    ticks?: boolean;
    disabled?: boolean;
    /** Submit in forms under this name. */
    name?: string;
    /** Text read out for a value instead of the number. */
    getValueText?: (value: number) => string;
    /** The thumb's lens material. Default: "clear". */
    material?: MaterialKind;
    /**
     * The filled part of the track, any CSS color. Default: system blue (`--lg-slider-fill`).
     * The thumb stays clear glass.
     */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Highlights on the lens that follow the pointer (or device tilt). Default: the scene's. */
    specular?: boolean;
}
/**
 * A horizontal slider whose thumb follows the finger and lifts into a glass lens while held.
 * The thumb is the focusable `role="slider"`: arrows step, Page Up/Down step by a tenth of the
 * range, Home and End go to the ends.
 */
export declare function GlassSlider({ value: valueProp, defaultValue, onValueChange, onValueCommit, min, max, step, ticks, disabled, name, getValueText, material, tint, appearance, specular, ref, style, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, "aria-describedby": ariaDescribedby, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, ...props }: GlassSliderProps): import("react").JSX.Element;
