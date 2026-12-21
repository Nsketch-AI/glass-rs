import { type ReactNode, type Ref } from "react";
import { type GlassSurfaceOwnProps } from "./surface.js";
interface Common extends Pick<GlassSurfaceOwnProps, "appearance" | "material" | "specular" | "tint" | "adaptive"> {
    className?: string;
}
interface FieldProps extends Common {
    label?: string;
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    ref?: Ref<HTMLInputElement>;
}
export interface GlassSearchFieldProps extends FieldProps {
    expandable?: boolean;
    /** Show a focus ring with a softer outer edge around the search field. @default true */
    focusRing?: boolean;
}
export interface GlassComposerProps extends FieldProps {
    onSend: (message: string) => void;
    sendLabel?: string;
}
export interface GlassNoticeProps extends Common {
    children: ReactNode;
    action?: {
        label: string;
        onClick: () => void;
    };
    onDismiss?: () => void;
}
export declare function GlassSearchField(props: GlassSearchFieldProps): import("react").JSX.Element;
export declare function GlassComposer(props: GlassComposerProps): import("react").JSX.Element;
export declare function GlassNotice({ children, action, onDismiss, ...glass }: GlassNoticeProps): import("react").JSX.Element;
export {};
