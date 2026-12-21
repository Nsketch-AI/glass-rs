import { type GlassGroupProps } from "./group.js";
export interface GlassMorphProps extends GlassGroupProps {
    /** Split the first piece into a group, or gather the group back into the first piece. */
    expanded: boolean;
    /** Distance between the expanded pieces in pixels. Default: 16. */
    gap?: number;
    /** Axis along which pieces spread out. Default: "horizontal". */
    orientation?: "horizontal" | "vertical";
}
/** Lay out glass children in a stable footprint. The first is also the collapsed control. */
export declare function GlassMorph({ expanded, gap, orientation, spacing, style, children, ref, ...props }: GlassMorphProps): import("react").JSX.Element;
