import { type ReactNode, type RefObject } from "react";
export interface GlassLiquidPanelProps {
    open: boolean;
    /** The button it grows out of and melts back into. Hidden while the panel is shown. */
    trigger: RefObject<HTMLElement | null>;
    /** The button's icon, carried by its drop. */
    face?: ReactNode;
    /** The panel's corner radius. Default: 32. */
    radius?: number;
    /** Fired once it has melted back into the button: unmount the panel. */
    onClosed?: () => void;
    className?: string;
    children?: ReactNode;
}
/**
 * Glass that a button melts into. Fills its positioned parent, which should cover the button.
 * The browser blurs what is behind it, so it keeps up over playing video on a phone, and focus,
 * keyboard and dismissal stay with whatever menu or popover it is placed in.
 */
export declare function GlassLiquidPanel({ open, trigger, face, radius, onClosed, className, children, }: GlassLiquidPanelProps): import("react").JSX.Element;
