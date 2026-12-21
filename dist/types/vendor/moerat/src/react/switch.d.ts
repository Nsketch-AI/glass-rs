import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol.js";
export interface GlassSwitchProps extends Omit<ComponentPropsWithRef<"button">, "onChange" | "value" | "defaultChecked" | "role"> {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    /** The thumb's lens material. Default: "clear". */
    material?: MaterialKind;
    /**
     * The track's color while on, any CSS color. Default: system green (`--lg-switch-on`). The
     * thumb stays clear glass.
     */
    tint?: string | null;
    /** Light or dark glass whatever the scene's appearance. Default: the scene's. */
    appearance?: Appearance;
    /** Highlights on the lens that follow the pointer (or device tilt). Default: the scene's. */
    specular?: boolean;
    /** Submit in forms under this name while on. */
    name?: string;
    /** The value submitted while on. Default: "on". */
    value?: string;
}
/**
 * An on/off switch. The thumb springs between sides and lifts into a glass lens while
 * held; it can be dragged across.
 */
export declare function GlassSwitch({ checked: checkedProp, defaultChecked, onCheckedChange, material, tint, appearance, specular, name, value, disabled, ref, onClick, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture, onKeyDown, onKeyUp, onBlur, ...props }: GlassSwitchProps): import("react").JSX.Element;
