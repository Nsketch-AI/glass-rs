import { type ComponentPropsWithRef } from "react";
import type { GlassSegmentedProps as SegmentedProps } from "../vendor/moerat/src/react/index.js";
export * from "../vendor/moerat/src/react/index.js";
export { preloadGlass } from "./motion.js";
export { GlassIconButton, type GlassIconButtonProps } from "./icon-button.js";
export type GlassSegmentedProps = SegmentedProps & {
    /** Convenience form for v0.1 callers. Omit to use upstream children and tab semantics. */
    items?: readonly {
        value: string;
        label: string;
    }[];
};
export declare function GlassSegmented({ items, children, ...props }: GlassSegmentedProps): import("react").JSX.Element;
/** Register a video exactly once in the nearest scene, including after a scene remount. */
export declare function GlassVideo({ ref, ...props }: ComponentPropsWithRef<"video">): import("react").JSX.Element;
