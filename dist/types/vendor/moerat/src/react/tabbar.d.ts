import { type ReactNode } from "react";
import type { GlassSegmentedItemProps, GlassSegmentedProps } from "./segmented.js";
export interface GlassTabBarProps extends Omit<GlassSegmentedProps, "kind" | "floating"> {
    /** Show only the selected tab. Activate it to request expansion. */
    minimized?: boolean;
    /** Start in the compact state. Default: false. */
    defaultMinimized?: boolean;
    /** Reports changes requested by scrolling or activating the compact bar. */
    onMinimizedChange?: (minimized: boolean) => void;
    /** Minimize on downward scroll and expand on upward scroll. Default: false. */
    minimizeOnScroll?: boolean;
    /** Element to watch for scrolling. Defaults to the window. */
    scrollTarget?: HTMLElement | null;
}
/**
 * The floating tab bar of iOS 26, sized and moving like it: a 58 px capsule of regular glass,
 * tabs of a 28 px icon over a 10 px label, the selected one on a pill that lifts into a lens under a finger, follows a
 * drag and stretches the bar at its ends.
 *
 * It sizes itself for any number of tabs: each asks for `--lg-tab-width` (80 px) and they all
 * shrink evenly when that is more than the room the bar has, so two tabs make a short bar and
 * five fill a phone's width. Give the bar a `width` to have it fill a space instead.
 */
export declare function GlassTabBar({ material, minimized, defaultMinimized, onMinimizedChange, minimizeOnScroll, scrollTarget, value, defaultValue, onValueChange, children, onClick, ...props }: GlassTabBarProps): import("react").JSX.Element;
export interface GlassTabProps extends Omit<GlassSegmentedItemProps, "children"> {
    /** The tab's symbol: an `svg` or `img`, drawn at `--lg-tab-icon-size` (28 px) whatever its own size. */
    icon: ReactNode;
    /** The tab's name, shown under the symbol. */
    label: ReactNode;
}
/** One tab: an icon over its label. */
export declare function GlassTab({ icon, label, ...props }: GlassTabProps): import("react").JSX.Element;
