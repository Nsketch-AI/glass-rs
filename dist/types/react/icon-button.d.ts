import { type ComponentPropsWithRef } from "react";
import { type GlassSurfaceOwnProps } from "../vendor/moerat/src/react/surface.js";
export interface GlassIconButtonProps extends ComponentPropsWithRef<"button">, Pick<GlassSurfaceOwnProps, "material" | "specular" | "tint" | "tintAmount"> {
    /** Diameter in CSS pixels. Defaults to 40. Give the icon an accessible name on the button. */
    size?: number;
}
/** Round navigation button with a compositor-backed center over scrolling media. */
export declare function GlassIconButton({ size, tintAmount, type, style, ...props }: GlassIconButtonProps): import("react").JSX.Element;
