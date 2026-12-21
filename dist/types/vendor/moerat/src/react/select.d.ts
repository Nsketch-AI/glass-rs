import type { ComponentPropsWithRef, ReactNode } from "react";
import type { GlassButtonProps } from "./button.js";
import { GlassMenuSeparator } from "./menu.js";
import type { GlassMenuPopupProps } from "./menu.js";
/**
 * A select is a menu whose rows are options: it opens from its trigger on the same glass, with the
 * same drop, and the trigger shows the chosen option. It is the menu's machinery with a listbox's
 * roles, so placement, keyboard, typeahead and dismissal behave the same in both.
 */
export type SelectSize = "sm" | "default";
export interface GlassSelectProps {
    /** The chosen option's value, controlled. */
    value?: string | null;
    /** The option chosen at first when uncontrolled. Default: none (the placeholder shows). */
    defaultValue?: string | null;
    /** Called when the user chooses an option. */
    onValueChange?: (value: string) => void;
    /** Controlled visibility of the options. */
    open?: boolean;
    /** Initial visibility when uncontrolled. Default: false. */
    defaultOpen?: boolean;
    /** Called when the user opens or closes the options. */
    onOpenChange?: (open: boolean) => void;
    /** What the trigger shows while nothing is chosen. A trigger's own `placeholder` wins. */
    placeholder?: ReactNode;
    /** The trigger can't be pressed. Default: false. */
    disabled?: boolean;
    /** Marks the select invalid (`aria-invalid`). Default: false. */
    invalid?: boolean;
    /** Marks the field required on the trigger and hidden input. Default: false. */
    required?: boolean;
    /** Submit the chosen value with a form under this name. */
    name?: string;
    /** HTML `autocomplete` attribute forwarded to the hidden form input. */
    autoComplete?: string;
    /** Associates the hidden form input with a form element by id. */
    form?: string;
    children?: ReactNode;
}
/**
 * A select: a `GlassSelectTrigger` showing the chosen option and a `GlassSelectPopup` of
 * `GlassSelectOption`s. Like `GlassMenu`, it renders no element of its own (only a hidden input
 * when it has a `name`).
 */
export declare function GlassSelect({ value: valueProp, defaultValue, onValueChange, open, defaultOpen, onOpenChange, placeholder, disabled, invalid, required, name, autoComplete, form, children, }: GlassSelectProps): import("react").JSX.Element;
export interface GlassSelectTriggerProps extends Omit<GlassButtonProps, "specular" | "value"> {
    /** What it shows while nothing is chosen. Default: the select's `placeholder`. */
    placeholder?: ReactNode;
    /** Trigger height and padding. Default: "default". */
    size?: SelectSize;
    /** Marks the trigger invalid (`aria-invalid`). Default: the select's `invalid`. */
    invalid?: boolean;
    /** Leading symbol shown while empty, or when the chosen option has no `icon`. */
    icon?: ReactNode;
}
/** The button that opens the options, showing the chosen one and a chevron. */
export declare function GlassSelectTrigger({ placeholder, size, invalid, icon, tint, ref, onClick, onKeyDown, disabled, children, ...props }: GlassSelectTriggerProps): import("react").JSX.Element;
export interface GlassSelectPopupProps extends GlassMenuPopupProps {
    /**
     * Align the chosen option over the trigger and morph the trigger into the panel. When false, the
     * panel opens beside the trigger and leaves it visible. Default: true.
     */
    alignItemWithTrigger?: boolean;
}
/**
 * The options' panel: the menu's floating glass, grown out of the trigger. It is at least as wide
 * as the trigger, opens on the chosen option, and closes on a choice, Escape, Tab or a click
 * outside. Typing an option's first letters moves to it.
 */
export declare function GlassSelectPopup({ radius, alignItemWithTrigger, offset, ...props }: GlassSelectPopupProps): import("react").JSX.Element;
export interface GlassSelectOptionProps extends Omit<ComponentPropsWithRef<"div">, "role" | "onSelect"> {
    /** What choosing it sets the select's value to. */
    value: string;
    disabled?: boolean;
    /** The text typing an option's first letters matches. Default: its text. */
    textValue?: string;
    /** A symbol before the label, also shown in the trigger while this option is chosen. */
    icon?: ReactNode;
    /** A second line of supporting text beneath the label, shown in the list only. */
    description?: ReactNode;
}
/** One option: its label, optional icon and description, and a checkmark at the end while chosen. */
export declare function GlassSelectOption({ value, disabled, textValue, icon, description, children, onClick, onKeyDown, ref, ...props }: GlassSelectOptionProps): import("react").JSX.Element;
export interface GlassSelectGroupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
}
/** Options that belong together, named by the `GlassSelectLabel` inside it. */
export declare function GlassSelectGroup(props: GlassSelectGroupProps): import("react").JSX.Element;
export interface GlassSelectLabelProps extends ComponentPropsWithRef<"div"> {
}
/** A small title over a group of options. */
export declare function GlassSelectLabel(props: GlassSelectLabelProps): import("react").JSX.Element;
/** A rule between groups of options. */
export declare const GlassSelectSeparator: typeof GlassMenuSeparator;
export type GlassSelectSeparatorProps = ComponentPropsWithRef<"div">;
