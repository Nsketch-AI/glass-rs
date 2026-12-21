import { GlassDialog, GlassDialogDescription, GlassDialogTitle, GlassDialogTrigger, type GlassDialogActionProps, type GlassDialogPopupProps } from "./dialog.js";
export declare const GlassActionSheet: typeof GlassDialog;
export declare const GlassActionSheetTrigger: typeof GlassDialogTrigger;
export declare const GlassActionSheetTitle: typeof GlassDialogTitle;
export declare const GlassActionSheetDescription: typeof GlassDialogDescription;
export type { GlassDialogProps as GlassActionSheetProps, GlassDialogTriggerProps as GlassActionSheetTriggerProps, GlassDialogTitleProps as GlassActionSheetTitleProps, GlassDialogDescriptionProps as GlassActionSheetDescriptionProps, } from "./dialog.js";
export interface GlassActionSheetPopupProps extends Omit<GlassDialogPopupProps, "placement"> {
    /** Corner radius in pixels. Default: 30. */
    radius?: number;
    /** Width in pixels, limited by the available space. Default: 380. */
    width?: number;
}
/** A bottom-aligned modal with vertically stacked actions and an optional cancel row. */
export declare function GlassActionSheetPopup({ radius, width, ...props }: GlassActionSheetPopupProps): import("react").JSX.Element;
export interface GlassActionSheetActionProps extends Omit<GlassDialogActionProps, "variant"> {
    /** A cancel row is separated from the other actions. */
    variant?: "secondary" | "primary" | "destructive" | "cancel";
}
export declare function GlassActionSheetAction({ variant, ...props }: GlassActionSheetActionProps): import("react").JSX.Element;
