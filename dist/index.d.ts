import { type ComponentPropsWithoutRef, type CSSProperties } from "react";
/** Resolves false if the browser or CSP disallows WebAssembly. Controls stay usable. */
export declare function preloadGlass(): Promise<boolean>;
type Material = "regular" | "clear";
type SurfaceProps = ComponentPropsWithoutRef<"div"> & {
    radius?: number;
    material?: Material;
};
export declare function GlassSurface({ radius, material, className, style, children, ...props }: SurfaceProps): import("react").JSX.Element;
export declare function GlassButton({ className, children, type, ...props }: ComponentPropsWithoutRef<"button">): import("react").JSX.Element;
export declare function GlassSwitch({ className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type">): import("react").JSX.Element;
export declare function GlassSlider({ className, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type">): import("react").JSX.Element;
export type GlassSegmentedProps = {
    items: readonly {
        value: string;
        label: string;
    }[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    "aria-label": string;
    material?: Material;
    floating?: boolean;
    className?: string;
    style?: CSSProperties;
    disabled?: boolean;
};
export declare function GlassSegmented({ items, value, defaultValue, onValueChange, material, floating, className, style, disabled, ...props }: GlassSegmentedProps): import("react").JSX.Element | null;
export {};
