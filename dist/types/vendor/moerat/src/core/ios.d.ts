import type { CSSProperties } from "react";
import { type TintAmount } from "./tint.js";
export declare function iosDetail(t: number): number;
export declare function darkIconStyle(amount?: TintAmount): CSSProperties;
export declare function iosFace(dark: boolean, t: number, shortSide: number): {
    lift: number;
    gain: number;
    curve: number;
    frost: number;
    saturation: number;
};
export declare function trackStyle(light: boolean, floating: boolean, value?: TintAmount, tint?: string | null, style?: "picker" | "glass" | "toolbar"): CSSProperties;
