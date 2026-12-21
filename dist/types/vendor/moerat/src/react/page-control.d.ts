import { type ComponentPropsWithRef } from "react";
import { type GlassSurfaceOwnProps } from "./surface.js";
export interface GlassPageControlProps extends Omit<ComponentPropsWithRef<"div">, "role" | "defaultValue" | "onChange" | "children">, Pick<GlassSurfaceOwnProps, "appearance" | "material" | "tint" | "adaptive"> {
    /** Total number of pages. */
    count: number;
    /** Current page, starting at zero. */
    value?: number;
    /** Initial page, starting at zero. Default: 0. */
    defaultValue?: number;
    /** Receives the zero-based page index during scrubbing. */
    onValueChange?: (value: number) => void;
    /** Largest number of dots shown at once, with a minimum of three. Default: 7. */
    maxVisible?: number;
    /** Hide the control when there is only one page. Default: false. */
    hidesForSinglePage?: boolean;
    disabled?: boolean;
}
export declare function GlassPageControl({ count, value, defaultValue, onValueChange, maxVisible, hidesForSinglePage, disabled, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, ...props }: GlassPageControlProps): import("react").JSX.Element | null;
