import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import type { Appearance, MaterialKind } from "../protocol.js";
import type { GlassButtonProps } from "./button.js";
export type DialogRole = "dialog" | "alertdialog";
export type DialogActionVariant = "secondary" | "primary" | "destructive";
export type DialogActionsDirection = "horizontal" | "vertical";
export declare function focusablesIn(root: HTMLElement): HTMLElement[];
interface DialogContext {
    readonly open: boolean;
    readonly setOpen: (open: boolean) => void;
    readonly role: DialogRole;
    readonly dismissible: boolean;
    readonly popupId: string;
    readonly titleId: string;
    readonly descriptionId: string;
    readonly hasTitle: boolean;
    readonly hasDescription: boolean;
    readonly registerTitle: () => () => void;
    readonly registerDescription: () => () => void;
    readonly trigger: React.RefObject<HTMLElement | null>;
    /** A replacing popover carries the button face on top of the moving glass. */
    readonly faceHost: HTMLDivElement | null;
    readonly setFaceHost: (host: HTMLDivElement | null) => void;
}
export declare const useDialog: (part: string) => DialogContext;
export interface GlassDialogProps {
    /** Controlled visibility of the dialog. */
    open?: boolean;
    /** Initial visibility when uncontrolled. Default: false. */
    defaultOpen?: boolean;
    /** Called when the user requests to open or close the dialog. */
    onOpenChange?: (open: boolean) => void;
    /** Semantic dialog role. Use "alertdialog" for confirmations that require a response. Default: "dialog". */
    role?: DialogRole;
    /** Close on Escape or a click on the backdrop. Default: true. */
    dismissible?: boolean;
    children?: ReactNode;
}
/**
 * A Liquid Glass dialog: a floating frosted alert or confirmation panel with spring open/close
 * motion, modal focus management, and capsule action buttons.
 */
export declare function GlassDialog({ open: openProp, defaultOpen, onOpenChange, role, dismissible, children, }: GlassDialogProps): import("react").JSX.Element;
export interface GlassDialogTriggerProps extends Omit<GlassButtonProps, "specular"> {
    /** Render this element as the trigger instead of a `GlassButton`, with trigger props merged in. */
    render?: ReactElement;
}
/** The button that opens the dialog, or any element passed via `render`. */
export declare function GlassDialogTrigger({ render, ref, onClick, ...props }: GlassDialogTriggerProps): import("react").JSX.Element;
export interface GlassDialogPopupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
    /** Where the dialog renders. Default: the scene's root element, or document.body. */
    container?: HTMLElement | null;
    /** Glass material. Default: the scene's material. */
    material?: MaterialKind;
    /** CSS color mixed into the glass. */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Adapt to what is behind this dialog. Default: the scene's. */
    adaptive?: boolean;
    /** Corner radius in pixels. Default: 34. */
    radius?: number;
    /** Place the dialog at the lower edge with a slide transition. Default: "center". */
    placement?: "center" | "bottom";
    /** Dialog width in pixels. Default: 300. */
    width?: number;
    /** Show a dimmed scrim behind the dialog. Default: true. */
    backdrop?: boolean;
    /**
     * Center inside the scene or `container` bounds (`position: absolute`) instead of covering the
     * whole viewport (`position: fixed`). Default: false.
     */
    contained?: boolean;
    /** Move keyboard focus into the dialog when it opens. Default: true. */
    autoFocus?: boolean;
}
/** The floating Liquid Glass dialog panel and backdrop. */
export declare function GlassDialogPopup({ container, ...props }: GlassDialogPopupProps): import("react").ReactPortal | null;
export interface GlassDialogTitleProps extends ComponentPropsWithRef<"h2"> {
}
/** The dialog's heading, wired automatically to `aria-labelledby`. */
export declare function GlassDialogTitle({ id, children, ...props }: GlassDialogTitleProps): import("react").JSX.Element;
export interface GlassDialogDescriptionProps extends ComponentPropsWithRef<"p"> {
}
/** Supporting copy beneath the title, wired automatically to `aria-describedby`. */
export declare function GlassDialogDescription({ id, ...props }: GlassDialogDescriptionProps): import("react").JSX.Element;
export interface GlassDialogActionsProps extends ComponentPropsWithRef<"div"> {
    /** Lay action pills in a row or stacked vertically. Default: "horizontal". */
    direction?: DialogActionsDirection;
}
/** Row or stack of capsule action pills at the bottom of the dialog. */
export declare function GlassDialogActions({ direction, ...props }: GlassDialogActionsProps): import("react").JSX.Element;
export interface GlassDialogActionProps extends ComponentPropsWithRef<"button"> {
    /** Visual prominence of the capsule button. Default: "secondary". */
    variant?: DialogActionVariant;
    /** Close the dialog after clicking unless `onClick` calls `preventDefault()`. Default: true. */
    closeOnClick?: boolean;
    /** Custom fill color for primary or destructive buttons. */
    tint?: string | null;
}
/** A capsule action button inside `GlassDialogActions`. */
export declare function GlassDialogAction({ variant, closeOnClick, tint, type, onClick, style, ...props }: GlassDialogActionProps): import("react").JSX.Element;
export interface GlassDialogCloseProps extends GlassDialogActionProps {
}
/** A secondary button that closes the dialog. */
export declare function GlassDialogClose({ variant, closeOnClick, ...props }: GlassDialogCloseProps): import("react").JSX.Element;
export {};
