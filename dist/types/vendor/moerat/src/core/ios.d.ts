import type { CSSProperties } from "react";
import type { TintAmount } from "./material.js";
export declare function iosFace(dark: boolean, t: number, shortSide: number): {
    lift: number;
    gain: number;
    curve: number;
    frost: number;
    saturation: number;
};
export declare function trackStyle(light: boolean, floating: boolean, value?: TintAmount, tint?: string | null, style?: "picker" | "glass" | "toolbar"): CSSProperties;
