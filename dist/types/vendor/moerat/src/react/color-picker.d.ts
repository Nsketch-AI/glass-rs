import type { ComponentPropsWithRef } from "react";
import type { Appearance } from "../protocol.js";
export interface GlassColorPickerProps extends Omit<ComponentPropsWithRef<"div">, "onChange" | "defaultValue" | "children"> {
    /** A six-digit hex color, such as "#34c759". */
    value?: string;
    defaultValue?: string;
    /** Called as the color changes, with a lowercase six-digit hex color. */
    onValueChange?: (value: string) => void;
    /** Called when a drag or key press ends. */
    onValueCommit?: (value: string) => void;
    /** The wheel's diameter, px. Default: 240. */
    size?: number;
    /** Submit the hex value with a form under this name. */
    name?: string;
    disabled?: boolean;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Highlights on the lens that follow the pointer. Default: the scene's. */
    specular?: boolean;
}
/**
 * A hue and saturation wheel. A small knob of the chosen color marks it; pressing the wheel lifts
 * the knob into a clear glass lens that follows the pointer, a point at its middle on the exact
 * color, so the colors around it show bent at its rim. Keyboard: left and right turn the hue, up
 * and down change the saturation (Shift for steps of 10).
 */
export declare function GlassColorPicker({ value, defaultValue, onValueChange, onValueCommit, size, name, disabled, appearance, specular, "aria-label": label, style, ref, ...props }: GlassColorPickerProps): import("react").JSX.Element;
